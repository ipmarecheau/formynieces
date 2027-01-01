<?php

use App\Models\Article;
use App\Models\ExamDrill;
use App\Models\HomeworkAssignment;
use App\Models\HomeworkPage;
use App\Models\Lesson;
use App\Models\PaperSitting;
use App\Models\PastPaperAttempt;
use App\Models\PracticeQuestion;
use App\Models\SupportTicket;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Support\VoyageIslands;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\DemoStudentSeeder;
use Illuminate\Routing\Route;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route as Router;
use Livewire\Features\SupportRedirects\SupportRedirects;

/**
 * Site audit: every GET page in the app, visited as a guest, a guardian, a student and an
 * admin, on the seeded demo family. No page may answer with a server error for anyone, and
 * each role must reach its own home. Routes that need a record the seed doesn't create are
 * listed in AUDIT_SKIPPED so a newly added route can never slip past the audit unnoticed.
 */
const AUDIT_SKIPPED = [
    'auth/{provider}/callback',             // external OAuth round-trip
    'auth/{provider}/redirect',             // external OAuth round-trip
    'verify-email/{id}/{hash}',             // signed link
    'go/handoff/{child}/commit',            // signed one-time handoff
];

function auditRoutes(): array
{
    return collect(Router::getRoutes()->getRoutes())
        ->filter(fn (Route $route) => in_array('GET', $route->methods(), true))
        ->reject(fn (Route $route) => preg_match('#^(livewire|_ignition|storage|sanctum|up$|filament/)#', $route->uri()))
        ->reject(fn (Route $route) => in_array($route->uri(), AUDIT_SKIPPED, true))
        ->values()
        ->all();
}

/** Fill a route's parameters from the seeded data; null when no record exists to show. */
function auditUrl(Route $route, User $child): ?string
{
    $uri = $route->uri();
    $firstId = function (string $model): ?int {
        return class_exists($model) ? $model::query()->value('id') : null;
    };

    if (preg_match('#^admin/(.+)/\{record\}/edit$#', $uri)) {
        $resource = collect(filament()->getPanel('admin')->getResources())
            ->first(fn (string $resource) => $resource::getUrl('index', panel: 'admin') !== null
                && str_contains($uri, trim(parse_url($resource::getUrl('index', panel: 'admin'), PHP_URL_PATH), '/')));
        $model = $resource ? $resource::getModel() : null;
        $id = $model ? ($model === User::class ? $child->id : $firstId($model)) : null;

        return $id ? url(str_replace('{record}', (string) $id, $uri)) : null;
    }

    $values = [
        'module' => $firstId(SyllabusModule::class),
        'student' => $child->id,
        'child' => $child->id,
        'island' => array_key_first(VoyageIslands::all()) ?? null,
        'article' => Article::query()->value('slug'),
        'drill' => $firstId(ExamDrill::class),
        'sitting' => $firstId(PaperSitting::class),
        'attempt' => $firstId(PastPaperAttempt::class),
        'assignment' => $firstId(HomeworkAssignment::class),
        'page' => $firstId(HomeworkPage::class),
        'lesson' => $firstId(Lesson::class),
        'ticket' => $firstId(SupportTicket::class),
        'draft' => null,
        'token' => 'audit-token',
        'scenario' => 'SH-01', // UT: the test-drive's demo sign-in, crawled like any page
        'feature' => 'sh',
    ];

    preg_match_all('/\{(\w+)\??\}/', $uri, $matches);
    foreach ($matches[1] as $param) {
        if (($values[$param] ?? null) === null) {
            return null;
        }
        $uri = preg_replace('/\{'.$param.'\??\}/', (string) $values[$param], $uri);
    }

    return url($uri);
}

/** One of each record the seed lacks, so pages behind a record are crawled too. */
function auditFixtures(User $child): void
{
    $now = now();
    $moduleId = SyllabusModule::query()->value('id');
    $group = app(ClassTimetable::class)->groupFor($child) ?? 'std5';
    $questionIds = PracticeQuestion::query()->limit(3)->pluck('id')->all();

    DB::table('class_plan_topics')->insert(['class_group' => $group, 'syllabus_module_id' => $moduleId, 'class_date' => $now->toDateString(), 'created_at' => $now, 'updated_at' => $now]);
    $assignmentId = DB::table('homework_assignments')->insertGetId(['class_group' => $group, 'title' => 'Audit homework', 'due_on' => $now->addDay()->toDateString(), 'syllabus_module_id' => $moduleId, 'created_at' => $now, 'updated_at' => $now]);
    $submissionId = DB::table('homework_submissions')->insertGetId(['homework_assignment_id' => $assignmentId, 'student_id' => $child->id, 'uploaded_by' => 'student', 'submitted_at' => $now, 'created_at' => $now, 'updated_at' => $now]);
    DB::table('homework_pages')->insert(['homework_submission_id' => $submissionId, 'path' => 'homework/audit.jpg', 'mime' => 'image/jpeg', 'created_at' => $now, 'updated_at' => $now]);
    DB::table('exam_drills')->insert(['class_group' => $group, 'held_on' => $now->toDateString(), 'question_ids' => json_encode($questionIds), 'created_at' => $now, 'updated_at' => $now]);
    DB::table('reading_passages')->insert(['title' => 'Audit passage', 'body' => 'The tide came in slowly.', 'reading_level' => 3, 'word_count' => 5, 'questions' => json_encode([]), 'created_at' => $now, 'updated_at' => $now]);
    DB::table('weekly_targets')->insert(['student_id' => $child->id, 'module_id' => $moduleId, 'week_start_date' => $now->startOfWeek()->toDateString(), 'created_at' => $now, 'updated_at' => $now]);
    DB::table('support_tickets')->insert(['user_id' => $child->id, 'role' => 'student', 'kind' => 'issue', 'message' => 'Audit ticket', 'created_at' => $now, 'updated_at' => $now]);
    $paperId = DB::table('past_papers')->insertGetId(['title' => 'Audit paper', 'subject' => 'Math', 'is_published' => true, 'created_at' => $now, 'updated_at' => $now]);
    $paperQuestionId = DB::table('past_paper_questions')->insertGetId(['past_paper_id' => $paperId, 'syllabus_module_id' => $moduleId, 'number' => 1, 'prompt' => 'What is 2 + 2?', 'options' => json_encode(['3', '4', '5', '6']), 'correct_answer' => '4', 'created_at' => $now, 'updated_at' => $now]);
    DB::table('past_paper_attempts')->insert(['student_id' => $child->id, 'mode' => 'drill', 'version_strategy' => 'fresh', 'started_at' => $now, 'created_at' => $now, 'updated_at' => $now]); // PB-06
    DB::table('paper_sittings')->insert(['student_id' => $child->id, 'past_paper_id' => $paperId, 'paper_code' => 'AUDIT-1', 'subject' => 'Math', 'question_ids' => json_encode([$paperQuestionId]), 'issued_at' => $now->toDateString(), 'created_at' => $now, 'updated_at' => $now]);
}

it('serves every page to every role without a server error', function () {
    $this->seed([DatabaseSeeder::class, DemoStudentSeeder::class]);

    $child = User::where('email', 'demo-student@smoothseas.test')->firstOrFail();
    auditFixtures($child);
    $roles = [
        'guest' => null,
        'guardian' => User::where('email', 'demo-guardian@smoothseas.test')->firstOrFail(),
        'student' => $child,
        'admin' => User::where('email', 'admin@smoothseas.org')->firstOrFail(),
    ];

    $errors = [];
    $visited = 0;
    $unfilled = [];

    foreach (auditRoutes() as $route) {
        $url = auditUrl($route, $child);
        if ($url === null) {
            $unfilled[] = $route->uri();

            continue;
        }

        foreach ($roles as $role => $user) {
            $this->app['auth']->forgetGuards();
            $this->flushSession();
            if ($user) {
                $this->actingAs($user);
            }

            $response = $this->get($url);
            $status = $response->getStatusCode();

            // A page whose Livewire mount() redirects never restores Laravel's redirector in
            // this long-lived test app (each real request gets a fresh one), so put it back.
            if (SupportRedirects::$redirectorCacheStack !== []) {
                app()->instance('redirect', SupportRedirects::$redirectorCacheStack[0]);
                SupportRedirects::$redirectorCacheStack = [];
            }
            $visited++;

            if ($status >= 500) {
                $errors[] = "{$status} {$role} GET /{$route->uri()}: ".str($response->exception?->getMessage())->limit(160);
            }
        }
    }

    expect($errors)->toBe([])
        ->and($visited)->toBeGreaterThan(250)
        ->and($unfilled)->toBe([
            'admin/past-paper-drafts/source/{draft}',            // needs an uploaded source PDF
            'admin/past-paper-drafts/source/{draft}/page/{page}',
        ]);
});

it('sends each role to a home that loads', function (string $email, string $expectedPathPrefix) {
    $this->seed([DatabaseSeeder::class, DemoStudentSeeder::class]);
    $user = User::where('email', $email)->firstOrFail();

    $response = $this->actingAs($user)->followingRedirects()->get('/dashboard');

    $response->assertOk();
    expect(parse_url(url()->current(), PHP_URL_PATH) ?? '/')->toStartWith($expectedPathPrefix);
})->with([
    'guardian' => ['demo-guardian@smoothseas.test', '/guardian'],
    'student' => ['demo-student@smoothseas.test', '/'],
    'admin' => ['admin@smoothseas.org', '/admin'],
]);

it('loads every page a role is meant to use', function (string $email, array $paths) {
    $this->seed([DatabaseSeeder::class, DemoStudentSeeder::class]);
    $child = User::where('email', 'demo-student@smoothseas.test')->firstOrFail();
    auditFixtures($child);
    $user = User::where('email', $email)->firstOrFail();
    $moduleId = SyllabusModule::query()->value('id');

    if ($paths === ['@admin']) {
        $paths = collect(Router::getRoutes()->getRoutes())
            ->map(fn (Route $route) => $route->uri())
            ->filter(fn (string $uri) => str_starts_with($uri, 'admin') && ! str_contains($uri, '{') && $uri !== 'admin/logout')
            ->map(fn (string $uri) => '/'.$uri)
            ->values()
            ->all();
        expect($paths)->not->toBeEmpty();
    }

    $failures = [];
    foreach ($paths as $path) {
        $path = str_replace(['{student}', '{module}'], [(string) $child->id, (string) $moduleId], $path);
        $this->app['auth']->forgetGuards();
        $status = $this->actingAs($user)->followingRedirects()->get($path)->getStatusCode();
        if ($status !== 200) {
            $failures[] = "{$status} {$path}";
        }
    }

    expect($failures)->toBe([]);
})->with([
    'guardian' => ['demo-guardian@smoothseas.test', [
        '/guardian/dashboard', '/guardian/progress', '/guardian/children', '/account', '/family',
        '/guardian/students/{student}/homework', '/guardian/students/{student}/past-papers', '/syllabus',
    ]],
    'student' => ['demo-student@smoothseas.test', [
        '/voyage', '/my-map', '/writing', '/homework', '/crew', '/morning-tide', '/syllabus',
        '/welcome-back', '/practice/{module}/enter',
    ]],
    'admin (every admin screen)' => ['admin@smoothseas.org', ['@admin']],
]);

it('loads the public site for a visitor', function (string $path) {
    $this->get($path)->assertOk();
})->with(['/', '/about', '/faq', '/blog', '/contact', '/book-a-call', '/brand', '/privacy', '/terms', '/login', '/register', '/go', '/sitemap.xml']);

it('no longer serves the retired features', function (string $path) {
    $this->get($path)->assertNotFound();
})->with(['/placement-report', '/reminders/feed', '/journal', '/admin/leads', '/admin/persona-runs', '/admin/chat-conversations']);
