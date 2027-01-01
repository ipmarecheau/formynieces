<?php

namespace App\Services\UserTesting;

use App\Models\DailyPlan;
use App\Models\DiagnosticSession;
use App\Models\GuardianProfile;
use App\Models\HomeworkAssignment;
use App\Models\ModuleStageCompletion;
use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\SupportTicket;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingPrompt;
use App\Models\WritingSubmission;
use App\Services\PastPapers\SeaAttemptService;
use App\Services\Practice\LearningGate;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use RuntimeException;

/**
 * Demo accounts for the test-drive: every scenario gets its OWN small family, built in exactly
 * the state that scenario needs, so each check is atomic — nothing one tester does in PB-05 can
 * change what another sees in PB-06, and "Start fresh" rebuilds it from nothing.
 *
 * Logins are deliberately simple and predictable (PB-05-usr / PB-05-pwd). That is only safe
 * because of the guard rails around them (best practice for seeded demo accounts):
 *
 *  - every account is flagged is_test (left out of analytics, digests and pushes) and lives on
 *    the reserved, undeliverable domain qa.test (RFC 2606), so no real person is ever emailed;
 *  - they can only be created, and the short usernames only work at sign-in, where
 *    config('user_testing.demo_accounts') is on — off by default in production;
 *  - auto-login (UserTestingController) refuses any account that is not is_test;
 *  - they hold no real personal data, and `user-testing:demo-accounts --purge` deletes them all
 *    (scheduled weekly for accounts unused for 30 days).
 *
 * Gates a demo account is built past (the "ready" state): email verification, age attestation
 * and terms, the parent-setup wizard, the child's boat/world-reveal/diagnostic onboarding, the
 * guardian reconciliation, Smooth's first-visit guides and the family-profile wizard. States
 * then add what a feature is gated on — mastered levels for real SEA questions, a sat paper,
 * homework set, a class placement — or deliberately stop before a gate the scenario is about.
 */
class ScenarioFixtures
{
    public const DEFAULT_STATE = 'ready';

    /** Bump when any state's recipe changes: existing demo families are rebuilt on next entry. */
    public const RECIPE_VERSION = 2;

    /** What each state means, shown to the tester beside the login. */
    public const STATES = [
        'ready' => 'A settled family: parent set up, child onboarded with a little progress and a 3-day streak.',
        'guides_unseen' => 'As "ready", but the child has not dismissed any of Smooth\'s how-to guides.',
        'brand_new' => 'A brand-new child who has not started onboarding (no boat yet).',
        'before_diagnostic' => 'A child who has launched their boat but not taken the placement quiz.',
        'weak_areas_before_diagnostic' => 'Parent listed weak areas at setup; the child has not taken the placement quiz yet.',
        'sea_ready' => 'Every Maths level conquered, so every real SEA question is open.',
        'sea_partial' => 'Every Maths level conquered except Measurement (MATH-040–045), so some real questions stay locked.',
        'sea_paper_sat' => 'As "sea_ready", and the child has sat and handed in the 2018 paper once.',
        'pending_confirmation' => 'A child who signed up on their own, waiting for their grown-up to confirm.',
        'parent_not_onboarded' => 'A parent with a verified email who has not finished the setup wizard.',
        'parent_no_child' => 'A set-up parent with no child yet.',
        'parent_unverified' => 'A parent who registered but has not verified their email yet.',
        'class_today' => 'A child placed in the Standard 5 accelerated class (Mon/Wed/Fri 18:30).',
        'class_now' => 'As "class_today" — the class room only opens in class time.',
        'homework_set' => 'A child in the accelerated class, with homework set for the class.',
        'lesson_done' => 'As "ready", and the lesson of this week\'s level is done, so its worked examples are open.',
        'practice_unlocked' => 'As "ready", and the lesson and worked examples of this week\'s level are done, so practice is open.',
        'active_history' => 'A child with one of every kind of activity: practice, a mastered level, writing, a finished day and a help request.',
    ];

    /**
     * The simple login for a scenario's main account, plus its linked accounts.
     *
     * @return array{username: string, password: string}
     */
    public static function credentials(string $scenarioId, string $role = ''): array
    {
        $base = strtoupper($scenarioId).($role !== '' ? '-'.$role : '');

        return ['username' => $base.'-usr', 'password' => $base.'-pwd'];
    }

    /** The stored email behind a short demo username ("PB-05-usr" → "pb-05-usr@qa.test"). */
    public static function emailFor(string $username): string
    {
        return strtolower($username).'@'.config('user_testing.email_domain');
    }

    /** Is this bare login one of the demo usernames (PB-05-usr, PB-05-kid-usr, BLOG-03-par-usr)? */
    public static function isDemoUsername(string $login): bool
    {
        return (bool) preg_match('/^[a-z]{2,4}-\d{2}[a-z]?(-(kid|par|adm))?-usr$/i', trim($login));
    }

    /**
     * Ensure a scenario's demo family exists in its state and return who to sign in as (null for
     * a signed-out visitor). Rebuilt from scratch when it does not exist yet, when its recipe
     * changed, or when $fresh is asked for.
     */
    public function prepare(string $scenarioId, string $persona, string $state = self::DEFAULT_STATE, bool $fresh = false): ?User
    {
        $this->assertAllowed();

        $id = strtoupper($scenarioId);
        $marker = "user-testing:demo:{$id}";
        $signature = $persona.'|'.$state.'|'.self::RECIPE_VERSION;

        if ($fresh || Cache::get($marker) !== $signature || ! $this->accounts($id)->exists()) {
            $this->reset($id);
            $this->build($id, $persona, $state);
            Cache::forever($marker, $signature);
        }

        if ($persona === 'guest') {
            return null;
        }

        return User::where('email', self::emailFor(self::credentials($id)['username']))->first();
    }

    /**
     * Every demo account of a scenario, with the role each plays — for the login box.
     *
     * @return array<int, array{role: string, username: string, password: string, label: string}>
     */
    public function loginsFor(string $scenarioId, string $persona, string $state = self::DEFAULT_STATE): array
    {
        $id = strtoupper($scenarioId);
        $rows = [];
        $childless = in_array($state, ['parent_no_child', 'parent_unverified'], true)
            || ($state === 'parent_not_onboarded' && $persona === 'parent');

        foreach ($this->roster($persona) as $role => $label) {
            if ($childless && $role === 'kid') {
                continue;
            }
            $rows[] = ['role' => $role === '' ? 'main' : $role, 'label' => $label] + self::credentials($id, $role);
        }

        return $rows;
    }

    /** Delete a scenario's demo family (only ever is_test accounts on the demo domain). */
    public function reset(string $scenarioId): int
    {
        $this->assertAllowed();

        $ids = $this->accounts(strtoupper($scenarioId))->pluck('id');

        if ($ids->isEmpty()) {
            return 0;
        }

        DB::transaction(function () use ($ids): void {
            // Children first, so a parent's delete never trips over a child still pointing at it.
            User::whereIn('id', $ids)->where('role', 'student')->delete();
            User::whereIn('id', $ids)->delete();
        });

        Cache::forget('user-testing:demo:'.strtoupper($scenarioId));

        return $ids->count();
    }

    /**
     * The stable login for a device scenario: the scenario's own main account.
     *
     * @return array{email: string, username: string, password: string, role: string}
     */
    public function deviceLogin(string $scenarioId, string $persona, string $state = self::DEFAULT_STATE): array
    {
        $user = $this->prepare($scenarioId, $persona === 'guest' ? 'parent' : $persona, $state);
        $creds = self::credentials($scenarioId);

        return ['email' => (string) $user?->email, 'role' => (string) $user?->role] + $creds;
    }

    /**
     * @return Builder<User>
     */
    private function accounts(string $id)
    {
        return User::query()
            ->where('is_test', true)
            ->where('email', 'like', strtolower($id).'-%@'.config('user_testing.email_domain'));
    }

    /**
     * Which accounts a scenario's family has: the persona's own account is the plain "-usr" one.
     *
     * @return array<string, string> [role suffix => label]
     */
    private function roster(string $persona): array
    {
        return match ($persona) {
            'child' => ['' => 'Child', 'par' => 'Their parent'],
            'parent' => ['' => 'Parent', 'kid' => 'Their child'],
            'admin' => ['' => 'Admin / teacher', 'kid' => 'A child', 'par' => 'That child\'s parent'],
            default => ['par' => 'A parent', 'kid' => 'Their child'],
        };
    }

    private function build(string $id, string $persona, string $state): void
    {
        $roster = array_keys($this->roster($persona));
        $guardianRole = in_array('par', $roster, true) ? 'par' : '';
        $childRole = in_array('kid', $roster, true) ? 'kid' : '';

        if ($persona === 'admin') {
            $this->account($id, '', ['name' => 'Demo Admin '.$id, 'role' => 'admin']);
        }

        $guardian = $this->guardian($id, $guardianRole, $state);

        if (in_array($state, ['parent_no_child', 'parent_unverified'], true) || ($state === 'parent_not_onboarded' && $persona === 'parent')) {
            return;
        }

        $this->child($id, $childRole, $guardian, $state);
    }

    private function guardian(string $id, string $role, string $state): User
    {
        $guardian = $this->account($id, $role, [
            'name' => 'Demo Parent '.$id,
            'role' => 'guardian',
            'age_attested_at' => now()->subDays(30),
            'terms_accepted_at' => now()->subDays(30),
            'terms_version' => (string) config('legal.terms_version', '1'),
        ]);

        GuardianProfile::updateOrCreate(['user_id' => $guardian->id], [
            'relationship' => 'mother',
            'update_channels' => ['email'],
            'digest_frequency' => 'weekly',
            'children_planned' => 1,
            'answered' => [],
            'onboarded_at' => $state === 'parent_not_onboarded' ? null : now()->subDays(30),
        ]);

        // The family-profile wizard on the parent home is a one-off; a settled parent has done it.
        $guardian->forceFill(['seen_guides' => ['profile_wizard']])->save();

        if ($state === 'parent_unverified') {
            $guardian->forceFill(['email_verified_at' => null])->save();
        }

        return $guardian;
    }

    private function child(string $id, string $role, User $guardian, string $state): User
    {
        $settled = ! in_array($state, ['brand_new', 'before_diagnostic', 'weak_areas_before_diagnostic', 'pending_confirmation'], true);
        $inClass = in_array($state, ['class_today', 'class_now', 'homework_set'], true);

        $child = $this->account($id, $role, [
            'name' => 'Kai '.$id,
            'preferred_name' => 'Kai',
            'nickname' => 'Captain '.$id,
            'role' => 'student',
            'parent_id' => $guardian->id,
            'birth_year' => now()->year - 10,
            'target_sea_year' => (int) config('classes.groups.accelerated.sea_year', now()->year + 1),
            'class_group' => $inClass ? 'accelerated' : null,
            'boat_name' => $state === 'brand_new' ? null : 'Sea Breeze',
            'boat_colour' => $state === 'brand_new' ? null : 'sunny',
            'world_revealed_at' => $settled ? now()->subDays(30) : null,
            'welcomed_at' => $settled ? now()->subDays(30) : null,
            'reminder_time' => '17:00',
            'onboarding_completed_at' => $settled ? now()->subDays(30) : null,
            'guardian_reconciled_at' => $settled ? now()->subDays(30) : null,
            'pending_since' => $state === 'pending_confirmation' ? now() : null,
            'guardian_email' => $state === 'pending_confirmation' ? $guardian->email : null,
            'known_weak_areas' => $state === 'weak_areas_before_diagnostic' ? ['Fractions', 'Measurement'] : null,
            'seen_guides' => $settled && $state !== 'guides_unseen' ? array_keys(config('guides', [])) : [],
        ]);

        if (! $settled) {
            return $child;
        }

        StudentJourney::updateOrCreate(['student_id' => $child->id], [
            'journey_start' => now()->subDays(30)->toDateString(),
            'exam_date' => now()->addMonths(4)->toDateString(),
        ]);

        DiagnosticSession::updateOrCreate(['student_id' => $child->id], [
            'status' => 'completed',
            'item_plan' => [],
            'current_item' => 0,
            'completed_at' => now()->subDays(30),
        ]);

        $this->master($child, SyllabusModule::orderBy('sequence_order')->take(6)->get());

        StudentStreak::updateOrCreate(
            ['student_id' => $child->id, 'type' => 'login'],
            ['count' => 3, 'last_activity_date' => now()->toDateString()],
        );

        $focus = SyllabusModule::orderBy('sequence_order')->skip(6)->first();
        if ($focus !== null) {
            WeeklyTarget::updateOrCreate(
                ['student_id' => $child->id, 'module_id' => $focus->id, 'week_start_date' => now()->startOfWeek()->toDateString()],
                ['is_completed' => false],
            );

            // The learning loop's own gates: lesson → worked examples → practice (LE-03).
            $gate = app(LearningGate::class);
            if (in_array($state, ['lesson_done', 'practice_unlocked'], true)) {
                $gate->markCompleted($child->id, $focus->id, ModuleStageCompletion::STAGE_LESSON);
            }
            if ($state === 'practice_unlocked') {
                $gate->markCompleted($child->id, $focus->id, ModuleStageCompletion::STAGE_TUTORIAL);
            }
        }

        match ($state) {
            'sea_ready', 'sea_paper_sat' => $this->master($child, $this->mathModules()),
            'sea_partial' => $this->master($child, $this->mathModules()->reject(
                fn (SyllabusModule $m): bool => in_array($m->code, ['MATH-040', 'MATH-041', 'MATH-042', 'MATH-043', 'MATH-044', 'MATH-045'], true),
            )),
            'homework_set' => $this->homeworkFor('accelerated'),
            'lesson_done' => 'As "ready", and the lesson of this week\'s level is done, so its worked examples are open.',
            'practice_unlocked' => 'As "ready", and the lesson and worked examples of this week\'s level are done, so practice is open.',
            'active_history' => $this->activeHistory($child),
            default => null,
        };

        if ($state === 'sea_paper_sat') {
            $this->sitPaper($child, 2018);
        }

        return $child;
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    private function account(string $id, string $role, array $attributes): User
    {
        $creds = self::credentials($id, $role);
        $seenGuides = $attributes['seen_guides'] ?? null;
        unset($attributes['seen_guides']);

        $user = User::updateOrCreate(
            ['email' => self::emailFor($creds['username'])],
            ['password' => $creds['password']] + array_intersect_key($attributes, array_flip((new User)->getFillable())),
        );

        // Not mass-assignable on User, so set directly (else updateOrCreate silently drops them).
        $user->forceFill(array_filter([
            'email_verified_at' => now()->subDays(30),
            'is_test' => true,
            'seen_guides' => $seenGuides,
        ] + array_diff_key($attributes, array_flip((new User)->getFillable())), fn ($v): bool => $v !== null))->save();

        return $user;
    }

    /**
     * @param  iterable<SyllabusModule>  $modules
     */
    private function master(User $child, iterable $modules): void
    {
        foreach ($modules as $module) {
            StudentProgress::updateOrCreate(
                ['student_id' => $child->id, 'module_id' => $module->id],
                ['status' => 'mastered', 'score' => 100, 'current_rung' => 5, 'current_streak' => 3,
                    'mastered_at' => now()->subDays(20), 'confirmed_at' => now()->subDays(20)],
            );
        }
    }

    /**
     * @return Collection<int, SyllabusModule>
     */
    private function mathModules()
    {
        return SyllabusModule::where('subject', 'Math')->whereNotNull('code')->get();
    }

    /** The class has homework due this week (created once; labelled as demo). */
    private function homeworkFor(string $group): void
    {
        if (HomeworkAssignment::where('class_group', $group)->where('due_on', '>=', now()->toDateString())->exists()) {
            return;
        }

        HomeworkAssignment::create([
            'class_group' => $group,
            'title' => '[Demo] Fractions practice',
            'instructions' => 'Demo homework for the test-drive: do the worksheet and upload a photo of each page.',
            'due_on' => now()->addDays(3)->toDateString(),
        ]);
    }

    /** One of every kind of activity, so the admin's activity log spans the whole journey (AL). */
    private function activeHistory(User $child): void
    {
        $question = PracticeQuestion::query()->first();
        PracticeAttempt::factory()->create(array_filter([
            'student_id' => $child->id,
            'practice_question_id' => $question?->id,
            'module_id' => $question?->module_id,
        ]));

        $prompt = WritingPrompt::query()->first() ?? WritingPrompt::factory()->create();
        WritingSubmission::factory()->create(['student_id' => $child->id, 'writing_prompt_id' => $prompt->id]);

        DailyPlan::updateOrCreate(
            ['student_id' => $child->id, 'date' => now()->subDay()->toDateString()],
            ['is_writing_day' => false, 'duties' => '[]', 'completed_at' => now()->subDay()],
        );

        SupportTicket::factory()->create(['user_id' => $child->id, 'student_id' => $child->id, 'role' => 'student']);
    }

    /** Sit and hand in a real paper, answering about two-thirds, so scores and timings exist. */
    private function sitPaper(User $child, int $year): void
    {
        $paper = PastPaper::where('year', $year)->first();

        if ($paper === null) {
            return;
        }

        $service = app(SeaAttemptService::class);
        $attempt = $service->startExam($child, $paper, PastPaperAttempt::STRATEGY_ORIGINAL);

        foreach ($attempt->items()->with('version')->get() as $i => $item) {
            if ($i % 3 !== 2) {
                $service->saveAnswer($attempt, $item->position, $item->version->answer, 45);
            }
        }

        $service->submit($attempt->refresh());
    }

    private function assertAllowed(): void
    {
        if (! config('user_testing.demo_accounts')) {
            throw new RuntimeException('Demo accounts are switched off here (USER_TESTING_DEMO_ACCOUNTS).');
        }
    }
}
