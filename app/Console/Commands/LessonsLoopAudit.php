<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Models\Lesson;
use App\Models\PracticeQuestion;
use App\Models\SyllabusModule;
use App\Services\Lessons\LessonLoopAudit;
use App\Support\LessonLoopTemplate;
use Illuminate\Console\Command;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Str;

/**
 * lessons:loop-audit — is every lesson's content enough for learning loop v2?
 *
 * For each level with a published lesson (or every playable level with --all), simulate children through
 * the real loop (LessonLoopAudit, no AI) and write one markdown report per lesson, an index ranked by
 * severity, and a JSON file. The simulation runs in a rolled-back transaction with mail, notifications,
 * queued jobs and outbound HTTP faked, so nothing is saved and no one is contacted.
 */
class LessonsLoopAudit extends Command
{
    protected $signature = 'lessons:loop-audit
        {--module=* : Only these module ids}
        {--subject= : Only this subject (e.g. Math, ELA)}
        {--all : Every playable level, not only those with a published lesson}
        {--out= : Output folder (default storage/app/lesson-loop-audit/<timestamp>)}';

    protected $description = 'Simulate learning loop v2 over every lesson (no AI) and report the content gaps per lesson';

    public function handle(LessonLoopAudit $audit): int
    {
        Notification::fake();
        Mail::fake();
        Queue::fake();
        Http::fake();
        config(['services.llm.key' => '']);

        $modules = $this->modules();
        if ($modules->isEmpty()) {
            $this->warn('No levels to audit.');

            return self::SUCCESS;
        }

        $out = (string) ($this->option('out') ?: storage_path('app/lesson-loop-audit/'.now()->format('Y-m-d_His')));
        File::ensureDirectoryExists($out.'/lessons');

        $results = [];
        $bar = $this->output->createProgressBar($modules->count());
        foreach ($modules as $module) {
            $result = $audit->audit($module);
            $result['file'] = 'lessons/'.$this->fileName($module).'.md';
            File::put($out.'/'.$result['file'], $this->lessonReport($result));
            $results[] = $result;
            $bar->advance();
        }
        $bar->finish();
        $this->newLine(2);

        File::put($out.'/index.md', $this->index($results));
        File::put($out.'/audit.json', json_encode($results, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

        $counts = collect($results)->countBy('status');
        $this->table(['Status', 'Lessons'], collect(['blocked', 'gaps', 'polish', 'ready'])->map(fn (string $status): array => [$status, $counts[$status] ?? 0])->all());
        $this->info("Reports written to {$out}");

        return self::SUCCESS;
    }

    /** @return Collection<int, SyllabusModule> */
    private function modules()
    {
        $ids = array_map('intval', (array) $this->option('module'));

        return SyllabusModule::query()
            ->when($ids !== [], fn ($query) => $query->whereIn('id', $ids))
            ->when($this->option('subject'), fn ($query, $subject) => $query->where('subject', $subject))
            ->when($ids === [] && ! $this->option('all'), fn ($query) => $query->whereIn('id', Lesson::where('is_published', true)->pluck('module_id')))
            ->when($ids === [] && $this->option('all'), fn ($query) => $query->where(fn ($q) => $q
                ->whereIn('id', Lesson::where('is_published', true)->pluck('module_id'))
                ->orWhereIn('id', PracticeQuestion::where('is_active', true)->distinct()->pluck('module_id'))))
            ->orderBy('subject')
            ->orderBy('sequence_order')
            ->get();
    }

    private function fileName(SyllabusModule $module): string
    {
        return Str::slug(($module->code ?: 'm'.$module->id).' '.$module->topic);
    }

    private const STATUS_LABELS = [
        'blocked' => '⛔ Blocked — a child can hit a dead end',
        'gaps' => '⚠️ Gaps — the loop runs, but a step is weaker than designed',
        'polish' => '🔧 Polish — below the authoring standard',
        'ready' => '✅ Ready for loop v2',
    ];

    private const SEVERITY_LABELS = ['blocker' => '⛔ Blocker', 'gap' => '⚠️ Gap', 'polish' => '🔧 Polish'];

    /** @param  array<string, mixed>  $result */
    private function lessonReport(array $result): string
    {
        $lines = [];
        $lines[] = "# {$result['topic']}";
        $lines[] = '';
        $lines[] = '- Level: '.($result['code'] ?: '#'.$result['module_id'])." · {$result['subject']} · module id {$result['module_id']}";
        $lines[] = '- Lesson: '.($result['lesson'] ?? '_none published_');
        $lines[] = '- Status: **'.self::STATUS_LABELS[$result['status']].'**';
        $bank = $result['stats']['bank'] ?? null;
        if ($bank) {
            $lines[] = "- Question bank: Easy {$bank['easy']} · Medium {$bank['medium']} · Tricky {$bank['tricky']} (standard ".LessonLoopTemplate::QUESTIONS_PER_RUNG.' each)';
        }
        $lines[] = '';

        $lines[] = '## Gaps to cover';
        $lines[] = '';
        if ($result['gaps'] === []) {
            $lines[] = 'None — this lesson has everything loop v2 draws on.';
        } else {
            $lines[] = '| Severity | Stage | What the simulation found | What to author |';
            $lines[] = '|---|---|---|---|';
            foreach ($result['gaps'] as $gap) {
                $lines[] = '| '.self::SEVERITY_LABELS[$gap['severity']].' | '.$gap['stage'].' | '.$this->cell($gap['detail']).' | '.$this->cell($gap['fix']).' |';
            }
        }
        $lines[] = '';

        $lines[] = '## Simulated children';
        $lines[] = '';
        foreach ($result['journeys'] as $journey => $steps) {
            $lines[] = "### {$journey}";
            $lines[] = '';
            foreach ($steps as $step) {
                $lines[] = '- '.($step['ok'] ? '✓' : '✗').' '.$step['text'];
            }
            $lines[] = '';
        }

        $lines[] = '## Other numbers';
        $lines[] = '';
        foreach (collect($result['stats'])->except('bank') as $key => $value) {
            $lines[] = '- '.Str::headline((string) $key).': '.(is_scalar($value) ? $value : json_encode($value));
        }
        $lines[] = '';
        $lines[] = '_Generated by `php artisan lessons:loop-audit` — a no-AI simulation against the LessonLoopTemplate contract._';

        return implode("\n", $lines)."\n";
    }

    /** @param  list<array<string, mixed>>  $results */
    private function index(array $results): string
    {
        $order = ['blocked' => 0, 'gaps' => 1, 'polish' => 2, 'ready' => 3];
        $sorted = collect($results)->sortBy(fn (array $r): string => ($order[$r['status']] ?? 9).'-'.$r['subject'].'-'.str_pad((string) $r['module_id'], 6, '0', STR_PAD_LEFT));
        $counts = collect($results)->countBy('status');
        $byGap = collect($results)->flatMap(fn (array $r): array => array_column($r['gaps'], 'key'))->countBy()->sortDesc();

        $lines = ['# Lesson loop audit — '.now()->format('Y-m-d H:i'), ''];
        $lines[] = count($results).' lessons simulated against learning loop v2 (no AI).';
        $lines[] = '';
        foreach (self::STATUS_LABELS as $status => $label) {
            $lines[] = "- {$label}: **".($counts[$status] ?? 0).'**';
        }
        $lines[] = '';
        $lines[] = '## Most common gaps';
        $lines[] = '';
        $lines[] = '| Requirement | Stage | Severity | Lessons |';
        $lines[] = '|---|---|---|---|';
        foreach ($byGap as $key => $count) {
            $requirement = LessonLoopTemplate::requirement((string) $key);
            $lines[] = "| {$this->cell($requirement['need'])} | {$requirement['stage']} | ".self::SEVERITY_LABELS[$requirement['severity']]." | {$count} |";
        }
        $lines[] = '';
        $lines[] = '## Every lesson';
        $lines[] = '';
        $lines[] = '| Status | Level | Lesson | Blockers | Gaps | Polish |';
        $lines[] = '|---|---|---|---|---|---|';
        foreach ($sorted as $r) {
            $bySeverity = collect($r['gaps'])->countBy('severity');
            $lines[] = '| '.Str::before(self::STATUS_LABELS[$r['status']], ' —').' | ['.$this->cell(($r['code'] ?: '#'.$r['module_id']).' '.$r['topic']).']('.$r['file'].') | '.$this->cell((string) ($r['lesson'] ?? '—'))
                .' | '.($bySeverity['blocker'] ?? 0).' | '.($bySeverity['gap'] ?? 0).' | '.($bySeverity['polish'] ?? 0).' |';
        }
        $lines[] = '';

        return implode("\n", $lines);
    }

    private function cell(string $text): string
    {
        return str_replace(['|', "\n"], ['\\|', ' '], $text);
    }
}
