<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaper;
use App\Models\PastPaperQuestion;
use App\Models\PastPaperQuestionVersion;
use App\Models\SeaObjective;
use App\Models\SyllabusModule;
use Illuminate\Support\Facades\DB;
use RuntimeException;

/**
 * PB-01/02/04 — loads the SEA bank exported by scripts/sea-papers/export_bank.mjs
 * (resources/sea-papers/bank/sea_<YEAR>_math.json.gz) into the past-paper tables.
 *
 * Idempotent: papers, questions and versions are matched on stable keys (source_ref, spec_key,
 * version) and updated in place, so attempts that point at them survive a re-import. A version's
 * verified guided steps are kept unless its numbers changed. An objective's module mapping is only
 * seeded when it has none, so an admin's corrections (PB-03) are never overwritten.
 */
class SeaBankImporter
{
    /** Each strand's multi-step Section III module (PB-02). */
    public const SECTION_III_MODULES = [
        'Number' => 'MATH-027',
        'Geometry' => 'MATH-035',
        'Measurement' => 'MATH-045',
        'Statistics' => 'MATH-051',
    ];

    /** Difficulty band by paper section: Section 1 → 1, 2 → 3, 3 → 5 (the loop's D1/D3/D5). */
    private const SECTION_DIFFICULTY = [1 => 1, 2 => 3, 3 => 5];

    private string $root;

    public function __construct(?string $root = null)
    {
        $this->root = $root ?? resource_path('sea-papers');
    }

    /**
     * @param  list<int>  $years  only these years (all when empty)
     * @return array{papers: int, questions: int, versions: int, objectives: int, mapped: int}
     */
    public function import(array $years = []): array
    {
        $objectives = $this->importObjectives();
        $mapped = $this->seedObjectiveModules();
        $papers = $questions = $versions = 0;

        foreach ($this->bankFiles($years) as $file) {
            $data = $this->readBank($file);
            [$q, $v] = DB::transaction(fn (): array => $this->importPaper($data));
            $papers++;
            $questions += $q;
            $versions += $v;
        }

        return compact('papers', 'questions', 'versions', 'objectives', 'mapped');
    }

    private function importObjectives(): int
    {
        $syllabus = json_decode((string) file_get_contents($this->root.'/syllabus/sea_math_syllabus.json'), true, flags: JSON_THROW_ON_ERROR);
        $now = now();
        $rows = array_map(fn (array $o): array => [
            'id' => (int) $o['id'],
            'subject' => 'Math',
            'strand' => $o['strand'],
            'subtopic' => $o['subtopic'],
            'process' => $o['process'],
            'text' => $o['text'],
            'created_at' => $now,
            'updated_at' => $now,
        ], $syllabus['objectives']);

        SeaObjective::upsert($rows, ['id'], ['subject', 'strand', 'subtopic', 'process', 'text', 'updated_at']);

        return count($rows);
    }

    /** Seeds the mapping only for objectives that have none yet (PB-03 edits win). */
    private function seedObjectiveModules(): int
    {
        $map = json_decode((string) file_get_contents($this->root.'/syllabus/objective_module_map.json'), true, flags: JSON_THROW_ON_ERROR)['map'];
        $moduleIds = SyllabusModule::query()->whereNotNull('code')->pluck('id', 'code');
        $alreadyMapped = DB::table('sea_objective_module')->distinct()->pluck('sea_objective_id')->flip();
        $rows = [];

        foreach ($map as $objectiveId => $codes) {
            if ($alreadyMapped->has((int) $objectiveId)) {
                continue;
            }
            foreach (array_values($codes) as $i => $code) {
                if ($moduleIds->has($code)) {
                    $rows[] = ['sea_objective_id' => (int) $objectiveId, 'syllabus_module_id' => $moduleIds[$code], 'is_primary' => $i === 0];
                }
            }
        }

        DB::table('sea_objective_module')->insertOrIgnore($rows);

        return count($rows);
    }

    /** @return list<string> */
    private function bankFiles(array $years): array
    {
        $files = glob($this->root.'/bank/sea_*_math.json.gz') ?: [];
        sort($files);

        return array_values(array_filter($files, function (string $file) use ($years): bool {
            preg_match('/sea_(\d{4})_math/', $file, $m);

            return $years === [] || in_array((int) $m[1], $years, true);
        }));
    }

    /** @return array<string, mixed> */
    private function readBank(string $file): array
    {
        $json = gzdecode((string) file_get_contents($file));
        if ($json === false) {
            throw new RuntimeException("Could not read {$file}");
        }

        return json_decode($json, true, flags: JSON_THROW_ON_ERROR);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array{0: int, 1: int}
     */
    private function importPaper(array $data): array
    {
        $sourceRef = sprintf('sea_%d_math', $data['year']);

        // Never take over a paper that was not imported from the SEA bank (an admin-made paper
        // that happens to use the same reference): stop and leave it exactly as it is.
        $clash = PastPaper::query()->where('source_ref', $sourceRef)
            ->where(fn ($q) => $q->whereNull('provenance')->orWhere('provenance', '!=', PastPaper::SEA_REPLICA))
            ->first();
        if ($clash) {
            throw new RuntimeException("Past paper #{$clash->id} ({$clash->title}) already uses the reference {$sourceRef} and is not an SEA import. Rename its reference, then import again.");
        }

        $paper = PastPaper::updateOrCreate(
            ['source_ref' => $sourceRef],
            [
                'title' => $data['title'],
                'subject' => 'Math',
                'provenance' => PastPaper::SEA_REPLICA,
                'is_published' => true,
                'year' => $data['year'],
                'exam_code' => $data['code'],
                'duration_minutes' => $data['duration_minutes'],
                'total_marks' => array_sum(array_column($data['questions'], 'marks')),
                'start_page' => $data['start_page'],
            ],
        );

        $strands = SeaObjective::query()->pluck('strand', 'id');
        $primaryModule = DB::table('sea_objective_module')->where('is_primary', true)->pluck('syllabus_module_id', 'sea_objective_id');
        $sectionThree = SyllabusModule::query()->whereIn('code', self::SECTION_III_MODULES)->pluck('id', 'code');
        $versions = 0;

        foreach ($data['questions'] as $q) {
            $strand = $strands[$q['objectives'][0]] ?? 'Number';
            $moduleId = (int) $q['section'] === 3
                ? ($sectionThree[self::SECTION_III_MODULES[$strand]] ?? $primaryModule[$q['objectives'][0]] ?? null)
                : ($primaryModule[$q['objectives'][0]] ?? null);
            $original = $q['versions'][0];

            $question = PastPaperQuestion::updateOrCreate(
                ['past_paper_id' => $paper->id, 'spec_key' => $q['key']],
                [
                    'number' => $q['number'],
                    'section' => $q['section'],
                    'marks' => $q['marks'],
                    'item_type' => $q['answer_type'],
                    'answer_type' => $q['answer_type'],
                    'answer_meta' => [
                        'prefix' => $q['prefix'],
                        'unit' => $q['unit'],
                        'fields' => $q['fields'],
                        'require_mixed' => $q['require_mixed'],
                        'new_page' => $q['new_page'],
                    ],
                    'render_source' => $q['render_source'],
                    'syllabus_module_id' => $moduleId,
                    'prompt' => $this->plainText($original['prompt_html']),
                    'correct_answer' => app(SeaAnswerMarker::class)->display($q['answer_type'], $original['answer'], $original['sample_text'], ['fields' => $q['fields']]),
                    'objective' => 'MOE #'.implode(', #', $q['objectives']),
                    'difficulty' => self::SECTION_DIFFICULTY[(int) $q['section']] ?? 3,
                    'provenance' => PastPaper::SEA_REPLICA,
                    'qc_status' => 'approved',
                    'is_withdrawn' => false,
                ],
            );

            $question->objectives()->sync(collect($q['objectives'])->mapWithKeys(fn (int $id, int $i): array => [$id => ['position' => $i]])->all());
            $versions += $this->importVersions($question, $q['versions']);
        }

        return [count($data['questions']), $versions];
    }

    /** @param list<array<string, mixed>> $versions */
    private function importVersions(PastPaperQuestion $question, array $versions): int
    {
        $existing = $question->versions()->get()->keyBy('version');

        if ($existing->isEmpty()) {
            $now = now();
            PastPaperQuestionVersion::insert(array_map(fn (array $v): array => [
                'past_paper_question_id' => $question->id,
                'version' => $v['version'],
                'params' => json_encode($v['params']),
                'prompt_html' => $v['prompt_html'],
                'diagram_html' => $v['diagram_html'],
                'answer' => json_encode($v['answer']),
                'sample_text' => $v['sample_text'] === null ? null : json_encode($v['sample_text']),
                'solution_html' => $v['solution_html'],
                'created_at' => $now,
                'updated_at' => $now,
            ], $versions));

            return count($versions);
        }

        foreach ($versions as $v) {
            $current = $existing->get($v['version']);
            $paramsChanged = $current === null || $current->params !== $v['params'];
            $attributes = [
                'params' => $v['params'],
                'prompt_html' => $v['prompt_html'],
                'diagram_html' => $v['diagram_html'],
                'answer' => $v['answer'],
                'sample_text' => $v['sample_text'],
                'solution_html' => $v['solution_html'],
            ];
            if ($paramsChanged) {
                $attributes += ['solution_steps' => null, 'steps_status' => null];
            }

            PastPaperQuestionVersion::updateOrCreate(
                ['past_paper_question_id' => $question->id, 'version' => $v['version']],
                $attributes,
            );
        }

        return count($versions);
    }

    private function plainText(string $html): string
    {
        $text = html_entity_decode(strip_tags(str_replace(['</p>', '<br>', '<br/>'], ' ', $html)), ENT_QUOTES | ENT_HTML5);

        return mb_substr(trim((string) preg_replace('/\s+/u', ' ', $text)), 0, 500);
    }
}
