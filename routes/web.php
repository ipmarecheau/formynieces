<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\ChildSetupController;
use App\Http\Controllers\Classes\ClassJoinController;
use App\Http\Controllers\Classes\ClassRoomController;
use App\Http\Controllers\Classes\HomeworkFileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DeviceTokenController;
use App\Http\Controllers\GuardianChildrenController;
use App\Http\Controllers\GuardianChildSelectController;
use App\Http\Controllers\GuardianPauseController;
use App\Http\Controllers\GuardianReconciliationController;
use App\Http\Controllers\LessonExportController;
use App\Http\Controllers\PastPaperController;
use App\Http\Controllers\PastPaperDraftController;
use App\Http\Controllers\PublicPageController;
use App\Http\Controllers\QaController;
use App\Http\Controllers\SeaPastPaperController;
use App\Http\Controllers\SupportTicketController;
use App\Http\Controllers\UserTestingController;
use App\Http\Controllers\VoyageController;
use App\Http\Middleware\EnsureParentOnboarded;
use App\Livewire\CrewRoom;
use App\Livewire\DiagnosticWalk;
use App\Livewire\ExamDrillPanel;
use App\Livewire\GuardianAccount;
use App\Livewire\GuardianClass;
use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianFamily;
use App\Livewire\GuardianProgress;
use App\Livewire\HomeworkPanel;
use App\Livewire\LessonWalk;
use App\Livewire\MissionPage;
use App\Livewire\ModuleEntry;
use App\Livewire\MorningTide;
use App\Livewire\ParentOnboarding;
use App\Livewire\PracticeWalk;
use App\Livewire\ReteachWalk;
use App\Livewire\SyllabusMap;
use App\Livewire\TutorialWalk;
use App\Livewire\UserTesting;
use App\Livewire\VoyageOnboarding;
use App\Livewire\WarmupWalk;
use App\Livewire\WorldReveal;
use App\Livewire\WritingStop;
use App\Services\Diagnostic\DiagnosticReconciliation;
use App\Services\Diagnostic\SessionLifecycle;
use App\Services\GuidedTime;
use Illuminate\Auth\Middleware\EnsureEmailIsVerified;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// Public marketing pages + the parent onboarding call (AB/FQ/CU/OC).
Route::get('/about', [PublicPageController::class, 'about'])->name('about');
Route::get('/faq', [PublicPageController::class, 'faq'])->name('faq');
Route::get('/how-we-teach', [PublicPageController::class, 'howWeTeach'])->name('how-we-teach');
Route::get('/contact', [PublicPageController::class, 'contact'])->name('contact');
Route::get('/terms', [PublicPageController::class, 'terms'])->name('terms');

// OV-01..03 + CS-01: Smooth's onboarding wizard. Open to a brand-new child ("I'm new" on /go),
// who signs up inside it, and to a signed-in child whose parent made their login.
Route::get('/onboard', VoyageOnboarding::class)->name('student.onboard');
Route::get('/privacy', [PublicPageController::class, 'privacy'])->name('privacy');
Route::get('/sitemap.xml', [PublicPageController::class, 'sitemap'])->name('sitemap');
// Add-to-Home-Screen: the web app manifest (served with its own content type).
Route::get('/manifest.webmanifest', [PublicPageController::class, 'manifest'])->name('manifest');
// smoothseas.org/apps — the short address for "get the apps".
Route::redirect('/apps', '/#get-the-app')->name('apps');

// Build-info — the commit SHA baked into the image (version.txt), so prod and staging
// can be asserted to run identical code. Public + tiny; used by the deploy parity check.
// NA-06: the apps check this on waking — is the session alive, and has a new version shipped?
Route::get('/app/ping', function () {
    $path = base_path('version.txt');

    return response()->json([
        'signed_in' => auth()->check(),
        'version' => is_file($path) ? trim((string) file_get_contents($path)) : 'dev',
    ]);
})->middleware('throttle:60,1')->name('app.ping');

Route::get('/version', function () {
    $path = base_path('version.txt');

    return response()->json([
        'commit' => is_file($path) ? trim((string) file_get_contents($path)) : 'unknown',
        'env' => app()->environment(),
    ]);
})->name('version');

// QA walkthrough surface for the autonomous test agent (token-gated; off unless QA_ACCESS_TOKEN is set).
Route::get('/qa/manifest', [QaController::class, 'manifest'])->name('qa.manifest');
Route::get('/qa/reports', [QaController::class, 'reports'])->name('qa.reports');
Route::post('/qa/report', [QaController::class, 'storeReport'])->name('qa.report');

// Brand assets gallery (SVG + PNG logo, banner, social card, favicon).
Route::get('/brand', fn () => response()->file(public_path('brand.html')))->name('brand');

// Public blog / resources library (BLOG).
Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{article}', [BlogController::class, 'show'])->name('blog.show');
Route::post('/contact', [PublicPageController::class, 'sendContact'])->name('contact.send');
Route::get('/book-a-call', [PublicPageController::class, 'book'])->name('book.call');
Route::post('/book-a-call', [PublicPageController::class, 'bookCall'])->name('book.store');

// In-app help button — any user, any screen, types a message or leaves a voice note.
Route::post('/help/ticket', [SupportTicketController::class, 'store'])->middleware('throttle:20,1')->name('support.ticket');

// Native push: a device registers its token on launch (PN-01).
Route::post('/push/token', [DeviceTokenController::class, 'store'])
    ->middleware(['auth', 'throttle:30,1'])->name('push.token');

// HW-04/05: homework files from the private disk — authorised per file in the controller.
Route::middleware('auth')->group(function () {
    Route::get('/homework/pages/{page}', [HomeworkFileController::class, 'page'])->name('homework.page');
    Route::get('/homework/{assignment}/worksheet', [HomeworkFileController::class, 'worksheet'])->name('homework.worksheet');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // Guardian-only — the Parent Portal.
    Route::middleware('role:guardian')->group(function () {
        Route::get('/guardian/dashboard', GuardianDashboard::class)
            ->name('guardian.dashboard')
            ->middleware(EnsureParentOnboarded::class);
        Route::get('/guardian/progress', GuardianProgress::class)
            ->name('guardian.progress')
            ->middleware(EnsureParentOnboarded::class);
        // PH-01: the Class tab — live class, homework, marks and past papers in one place.
        Route::get('/guardian/class', GuardianClass::class)
            ->name('guardian.class')
            ->middleware(EnsureParentOnboarded::class);
        // PH-02: a child chip in the top bar — remember the chosen child across every parent page.
        Route::get('/guardian/child/{child}', GuardianChildSelectController::class)
            ->name('guardian.child.select');
        // Polish pass: like every parent tab, the account waits for the wizard's required screens.
        Route::get('/account', GuardianAccount::class)
            ->name('guardian.account')
            ->middleware(EnsureParentOnboarded::class);
        Route::get('/family', GuardianFamily::class)
            ->name('guardian.family')
            ->middleware(EnsureParentOnboarded::class);
        // The old three-subject exam-agent page is superseded by Progress; keep the
        // address working for bookmarks and old emails.
        Route::redirect('/exam-agent', '/guardian/progress')
            ->name('exam-agent');
        // PW-02: the parent onboarding wizard — straight after sign-up (email or Google), before the
        // child's login. Open before the email is verified, like the child setup it replaces (FR-08).
        Route::get('/parent-setup', ParentOnboarding::class)
            ->withoutMiddleware(EnsureEmailIsVerified::class)
            ->name('parent.onboard');
        // FR-08: a new parent may add their first child before verifying their email —
        // the controller sends them to verify once a child exists.
        Route::get('/child-setup', [ChildSetupController::class, 'create'])
            ->withoutMiddleware(EnsureEmailIsVerified::class)
            ->name('child.setup');
        Route::post('/child-setup', [ChildSetupController::class, 'store'])
            ->withoutMiddleware(EnsureEmailIsVerified::class)
            ->name('child.store');

        // Parent Portal — manage children's logins (reveal / reset password on demand).
        Route::get('/guardian/children', [GuardianChildrenController::class, 'index'])
            ->name('guardian.children');
        Route::post('/guardian/children/{child}/reveal', [GuardianChildrenController::class, 'reveal'])
            ->name('guardian.children.reveal');
        Route::post('/guardian/children/{child}/reset', [GuardianChildrenController::class, 'reset'])
            ->name('guardian.children.reset');

        // RR-04: a guardian resolves a pending reconciliation from the Parent Portal.
        Route::post('/guardian/reconciliation/{student}/proceed', [GuardianReconciliationController::class, 'proceed'])
            ->name('guardian.reconciliation.proceed');
        Route::post('/guardian/reconciliation/{student}/keep', [GuardianReconciliationController::class, 'keep'])
            ->name('guardian.reconciliation.keep');

        // Pause / resume a student from the Parent Portal. [WT-04 / WT-05 / ML-03]
        Route::post('/guardian/students/{student}/pause', [GuardianPauseController::class, 'pause'])
            ->name('guardian.pause');
        Route::post('/guardian/students/{student}/resume', [GuardianPauseController::class, 'resume'])
            ->name('guardian.resume');

        // HW-03: the guardian's view of their child's homework — status, upload, marks.
        Route::get('/guardian/students/{student}/homework', HomeworkPanel::class)
            ->name('guardian.homework');

        // Past paper vertical slice: compose only from covered topics, print, upload,
        // then let the guardian confirm answers against the stored mark scheme.
        Route::get('/guardian/students/{student}/past-papers', [PastPaperController::class, 'index'])
            ->name('guardian.past-papers');
        Route::post('/guardian/students/{student}/past-papers', [PastPaperController::class, 'store'])
            ->name('guardian.past-papers.store');
        Route::get('/guardian/students/{student}/past-papers/{sitting}', [PastPaperController::class, 'show'])
            ->name('guardian.past-papers.show');
        Route::get('/guardian/students/{student}/past-papers/{sitting}/download', [PastPaperController::class, 'download'])
            ->name('guardian.past-papers.download');
        Route::post('/guardian/students/{student}/past-papers/{sitting}/upload', [PastPaperController::class, 'upload'])
            ->name('guardian.past-papers.upload');
        Route::get('/guardian/students/{student}/past-papers/{sitting}/review', [PastPaperController::class, 'review'])
            ->name('guardian.past-papers.review');
        Route::post('/guardian/students/{student}/past-papers/{sitting}/grade', [PastPaperController::class, 'grade'])
            ->name('guardian.past-papers.grade');
    });
});

Route::middleware('auth')->group(function () {
    // Admin/guardian: download a single lesson as a JSON bundle (LB-02). Authorised in the controller.
    Route::get('/lesson-bank/export/{lesson}', LessonExportController::class)->name('lessons.export');

    // Syllabus coverage — read-only map of every objective to its lesson + progress, for guardians
    // (their child). Children are redirected to their Voyage.
    Route::get('/syllabus', SyllabusMap::class)->name('syllabus');

    // Student-only — the learning loop.
    Route::middleware('role:student')->group(function () {
        Route::get('/diagnostic', function () {
            if (SessionLifecycle::isSettledFor(auth()->user())) {
                return redirect()->route('student.voyage');
            }

            return view('student.diagnostic-intro');
        })->name('diagnostic.intro');

        // CL-02/04: Join class — records attendance, then opens the class meeting.
        Route::get('/class/join', ClassJoinController::class)->name('class.join');

        // ZM-01..11: the class inside the app — the Zoom meeting beside the activity panel.
        Route::get('/class', ClassRoomController::class)->name('class.room');

        // ED-02: the fortnightly exam drill, sat in the app during class.
        Route::get('/exam-drill/{drill}', ExamDrillPanel::class)->name('student.exam-drill');

        // CW-02 / XP-11: the child's crew, crew chat and this week's boards.
        Route::get('/crew', CrewRoom::class)->name('student.crew');

        // PB-05..19: real SEA past papers — the exam simulator, drills, exam checks, guided solutions.
        Route::get('/past-papers', [SeaPastPaperController::class, 'index'])->name('student.past-papers');
        Route::post('/past-papers/drill', [SeaPastPaperController::class, 'drill'])->name('student.past-papers.drill');
        Route::post('/past-papers/tide', [SeaPastPaperController::class, 'tide'])->name('student.past-papers.tide');   // RQ-16
        Route::get('/mission/real-questions', [SeaPastPaperController::class, 'mission'])->name('student.mission.sea');   // RQ-14
        Route::post('/past-papers/{paper}/start', [SeaPastPaperController::class, 'start'])->name('student.past-papers.start');
        Route::get('/past-papers/attempts/{attempt}', [SeaPastPaperController::class, 'show'])->name('student.past-papers.attempt');
        Route::post('/past-papers/attempts/{attempt}/answers', [SeaPastPaperController::class, 'save'])->name('student.past-papers.save');
        Route::post('/past-papers/attempts/{attempt}/submit', [SeaPastPaperController::class, 'submit'])->name('student.past-papers.submit');
        Route::post('/past-papers/attempts/{attempt}/items/{position}/check', [SeaPastPaperController::class, 'checkItem'])->name('student.past-papers.check-item');
        Route::post('/past-papers/attempts/{attempt}/items/{position}/guide', [SeaPastPaperController::class, 'guide'])->name('student.past-papers.guide');
        Route::post('/past-papers/attempts/{attempt}/items/{position}/guide/reply', [SeaPastPaperController::class, 'guideReply'])->name('student.past-papers.guide-reply');
        Route::post('/practice/{module}/exam-check', [SeaPastPaperController::class, 'check'])->name('practice.exam-check');

        // HW-02: the child's homework — upload pages, hand in, see marks.
        Route::get('/homework', HomeworkPanel::class)->name('student.homework');

        Route::get('/practice/{module}', PracticeWalk::class)
            ->name('practice.walk');

        Route::get('/diagnostic/start', function () {
            if (SessionLifecycle::isSettledFor(auth()->user())) {
                return redirect()->route('student.voyage');
            }

            try {
                app(SessionLifecycle::class)
                    ->startOrResume(auth()->id());
            } catch (DomainException $e) {
                return redirect()->route('diagnostic.intro');
            }

            return redirect()->route('diagnostic.walk');
        })->name('diagnostic.start');

        Route::get('/diagnostic/walk', DiagnosticWalk::class)
            ->name('diagnostic.walk');

        // OV-06/08/09: the world reveal, the named chart, the reminder time and the chest.
        Route::get('/world', WorldReveal::class)->name('student.world');

        // RR-11: a pending student is held here (naming her guardian's login +
        // support) until the guardian decides or the 3-day hold times out.
        Route::get('/awaiting-guardian', function () {
            $student = auth()->user();

            if (! app(DiagnosticReconciliation::class)->isPending($student)) {
                return redirect()->route('student.voyage');
            }

            return view('student.awaiting-guardian', [
                'guardianEmail' => $student->guardian?->email,
            ]);
        })->name('student.awaiting-guardian');

        // The old student roadmap — retired for children; it now sails them to the Voyage.
        Route::get('/my-map', [DashboardController::class, 'index'])
            ->name('student.map');

        // The old first-login welcome page (TR-01, retired): the world reveal now sails straight to the Voyage.
        Route::redirect('/welcome', '/voyage')->name('student.welcome');

        // The Voyage — gamified standalone alternative to the dashboard. [AM]
        Route::get('/voyage', [VoyageController::class, 'overworld'])
            ->name('student.voyage');

        // Tier 2 — an island's own mini-voyage: a walkable interior path of levels.
        Route::get('/voyage/{island}', [VoyageController::class, 'island'])
            ->name('student.voyage.island');

        // The Morning Tide — the daily reading + vocabulary ritual. [DR/DV]
        Route::get('/morning-tide', MorningTide::class)
            ->name('student.morning-tide');

        // Today's mission behind "Sail the map" — re-check, today's level, exam mix. [DM-01..05]
        Route::get('/mission', MissionPage::class)
            ->name('student.mission');

        // The Writer's Log — the parallel writing track's home, reached from the
        // Writer's Log stop on any island. [WR-01/02/03]
        Route::get('/writing', WritingStop::class)
            ->name('student.writing');

        // Streak-celebration splash shown after login to students with active streaks.
        Route::get('/welcome-back', [DashboardController::class, 'studentSplash'])
            ->name('student.splash');

        // The front door to a module's loop: explainer -> competency check -> outcome. [LL-19/20/21]
        Route::get('/practice/{module}/enter', ModuleEntry::class)
            ->name('practice.enter');

        // AG-05: guided pages heartbeat here while she is actively engaged; each beat credits
        // a fixed active interval to today's 2-hour pool (practice never beats).
        Route::post('/guided-time/beat', function (GuidedTime $guidedTime) {
            $guidedTime->beat(auth()->id());

            return response()->json(['remaining' => $guidedTime->remainingSecondsToday(auth()->id())]);
        })->name('guided-time.beat');

        Route::get('/practice/{module}/lesson', LessonWalk::class)
            ->name('practice.lesson');

        Route::get('/practice/{module}/tutorial', TutorialWalk::class)
            ->name('practice.tutorial');

        // LL-56: the warm-up a rested level reopens with, before its worked examples.
        Route::get('/practice/{module}/warmup', WarmupWalk::class)
            ->name('practice.warmup');

        // The AI-assisted re-teach, entered when practice goes badly (LL-14…16, LL-22).
        Route::get('/practice/{module}/reteach', ReteachWalk::class)
            ->name('practice.reteach');

        Route::get('/practice/{module}', PracticeWalk::class)
            ->name('practice.walk');
    });
});

// Admin lesson verification (LE-11): walk any lesson in the real student renderer — as a student,
// or in the re-teach flow — with nothing recorded, so lessons can be checked on an ongoing basis.
// Admin-only: stream a support ticket's private voice note into the admin panel.
Route::get('/admin/support/{ticket}/audio', [SupportTicketController::class, 'audio'])
    ->middleware(['auth', 'role:admin'])->name('support.audio');

Route::middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/admin/past-paper-drafts/source/{draft}', [PastPaperDraftController::class, 'source'])
        ->name('admin.past-paper-drafts.source');
    Route::get('/admin/past-paper-drafts/source/{draft}/page/{page}', [PastPaperDraftController::class, 'page'])
        ->name('admin.past-paper-drafts.page');
    Route::get('/admin/lessons/{module}/preview', LessonWalk::class)
        ->defaults('mode', 'student')
        ->name('admin.lessons.preview');

    Route::get('/admin/lessons/{module}/preview-reteach', LessonWalk::class)
        ->defaults('mode', 'reteach')
        ->name('admin.lessons.preview-reteach');
});

// Guided test-drive (/user-testing): every live BDD scenario, walked in plain steps beside the
// real screen, signed in as that scenario's own demo family. Verdicts are evidence Isaac
// reviews, never a direct specs:verify. Behind the dev site's basic-auth.
Route::get('/user-testing', UserTesting::class)->name('user-testing');
Route::get('/user-testing/enter/{scenario}', [UserTestingController::class, 'enter'])->name('user-testing.enter');
Route::get('/user-testing/{feature}', UserTesting::class)->name('user-testing.feature');

require __DIR__.'/auth.php';
