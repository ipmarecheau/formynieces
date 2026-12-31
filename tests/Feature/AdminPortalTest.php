<?php

use App\Filament\NavigationGroup;
use App\Filament\Pages\Crews;
use App\Filament\Pages\Dashboard;
use App\Filament\Pages\Gradebook;
use App\Filament\Pages\LessonCreationGuide;
use App\Filament\Pages\LessonImportGuide;
use App\Filament\Pages\LiveClass;
use App\Filament\Pages\MarkingInbox;
use App\Filament\Pages\PacingSettings;
use App\Filament\Pages\StudentLogs;
use App\Filament\Resources\CapReviews\CapReviewResource;
use App\Filament\Resources\CapReviews\Pages\ListCapReviews;
use App\Filament\Resources\ContactMessages\Pages\ListContactMessages;
use App\Filament\Resources\HomeworkAssignments\HomeworkAssignmentResource;
use App\Filament\Resources\HomeworkAssignments\Pages\ListHomeworkAssignments;
use App\Filament\Resources\OnboardingCalls\Pages\ListOnboardingCalls;
use App\Filament\Resources\PushDeliveries\Pages\ListPushDeliveries;
use App\Filament\Resources\PushDeliveries\PushDeliveriesResource;
use App\Filament\Resources\StudentPlans\Pages\ListStudentPlans;
use App\Filament\Resources\StudentPlans\StudentPlanResource;
use App\Filament\Resources\SupportTickets\Pages\ListSupportTickets;
use App\Filament\Resources\SupportTickets\SupportTicketsResource;
use App\Filament\Resources\Users\Pages\EditUser;
use App\Filament\Resources\Users\Pages\ListUsers;
use App\Filament\Resources\Users\UserResource;
use App\Filament\Resources\WeeklyTargets\Pages\ListWeeklyTargets;
use App\Filament\Resources\WeeklyTargets\WeeklyTargetResource;
use App\Filament\Support\TableEmptyState;
use App\Filament\Widgets\ClassSnapshot;
use App\Filament\Widgets\NeedsYou;
use App\Filament\Widgets\TodayHero;
use App\Filament\Widgets\WeeklyActivityChart;
use App\Models\HomeworkAssignment;
use App\Models\HomeworkSubmission;
use App\Models\OnboardingCall;
use App\Models\PracticeAttempt;
use App\Models\StudentGuidedTime;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SupportTicket;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Providers\Filament\AdminPanelProvider;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use App\Services\Classes\TeachingToday;
use App\Services\Pacing\PlanOverview;
use App\Services\Push\Notifications\ClassNotifier;
use Database\Seeders\ModulePrerequisiteSeeder;
use Database\Seeders\SyllabusModuleSeeder;
use Filament\Actions\ActionGroup;
use Filament\Actions\Testing\TestAction;
use Filament\Support\Colors\Color;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/**
 * TD — the teacher-first admin portal: the SmoothSeas brand on the panel, a sidebar grouped by
 * job with badges, the "Today" dashboard (greeting + next class, needs you, class snapshot,
 * this week's minutes), Gradebook student cards, and the busiest tables tidied for a phone.
 */
beforeEach(function () {
    // Monday 4 Jan 2027, 5:05 pm in Trinidad — ten minutes before the foundation class starts.
    Carbon::setTestNow(Carbon::parse('2027-01-04 17:05', 'America/Port_of_Spain'));
    $this->admin = User::factory()->create(['role' => 'admin', 'name' => 'Isaac Admin']);
    $this->actingAs($this->admin);
});

/** A real child, optionally in a class, with a journey. */
function tdChild(string $name, string $group = 'foundation', bool $journey = true, bool $isTest = false): User
{
    $guardian = User::factory()->create(['role' => 'guardian']);
    $child = User::factory()->create([
        'role' => 'student', 'parent_id' => $guardian->id, 'name' => $name, 'class_group' => $group, 'is_test' => $isTest,
        'onboarding_completed_at' => now()->subWeeks(3),
    ]);
    $child->forceFill(['created_at' => now()->subWeeks(3)])->save();

    if ($journey) {
        StudentJourney::create([
            'student_id' => $child->id,
            'journey_start' => Carbon::today()->subWeeks(6)->toDateString(),
            'exam_date' => Carbon::today()->addWeeks(20)->toDateString(),
        ]);
    }

    return $child;
}

function tdPaperWaiting(User $child): HomeworkSubmission
{
    $assignment = HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'Fractions sheet', 'kind' => HomeworkAssignment::KIND_PAPER, 'due_on' => '2027-01-06']);

    return HomeworkSubmission::create(['homework_assignment_id' => $assignment->id, 'student_id' => $child->id, 'submitted_at' => now()->subHour()]);
}

it('dresses the admin panel in the SmoothSeas brand', function () {
    $panel = filament()->getPanel('admin');

    expect($panel->getBrandName())->toBe('SmoothSeas')
        ->and($panel->getFontFamily())->toBe('Nunito')
        ->and($panel->isSidebarCollapsibleOnDesktop())->toBeTrue()
        ->and(filament()->getPanel('admin')->getColors()['primary'][600] ?? null)->toBe('#0b5d7a')
        ->and(file_exists(public_path(AdminPanelProvider::THEME_STYLESHEET)))->toBeTrue();

    $this->get('/admin')
        ->assertSuccessful()
        ->assertSee(AdminPanelProvider::THEME_STYLESHEET, false)
        ->assertSee('brand-kit/favicon.svg', false)
        ->assertSee('images/voyage/companion/smooth.webp', false)
        ->assertSee('family=fredoka', false)
        ->assertSee(Color::convertToOklch('#0b5d7a'), false);

    // The sign-in card: Smooth, the sea art and the brand layer.
    auth()->logout();
    $this->get('/admin/login')->assertSuccessful()
        ->assertSee('ss-login-smooth', false)
        ->assertSeeText('Welcome aboard, captain.')
        ->assertSee(AdminPanelProvider::THEME_STYLESHEET, false);
    expect(file_get_contents(public_path(AdminPanelProvider::THEME_STYLESHEET)))->toContain("url('../images/voyage/overworld.webp')");
})->group('scenario:TD-01');

it('groups the sidebar by job, in order, each group with an icon', function () {
    expect(collect(NavigationGroup::cases())->map->getLabel()->all())
        ->toBe(['Today & teaching', 'Students', 'Families & support', 'Content', 'Settings & system'])
        ->and(collect(NavigationGroup::cases())->every(fn (NavigationGroup $group): bool => $group->getIcon() !== null))->toBeTrue();

    foreach ([Dashboard::class, LiveClass::class, MarkingInbox::class, Gradebook::class, HomeworkAssignmentResource::class, Crews::class] as $teaching) {
        expect($teaching::getNavigationGroup())->toBe(NavigationGroup::Teaching);
    }
    expect(UserResource::getNavigationGroup())->toBe(NavigationGroup::Students)
        ->and(StudentPlanResource::getNavigationGroup())->toBe(NavigationGroup::Students)
        ->and(WeeklyTargetResource::getNavigationGroup())->toBe(NavigationGroup::Students)
        ->and(SupportTicketsResource::getNavigationGroup())->toBe(NavigationGroup::Families);

    $this->get('/admin')->assertSuccessful()
        ->assertSeeTextInOrder(['Today & teaching', 'Today', 'Live class', 'Marking inbox', 'Gradebook', 'Homework', 'Crews', 'Students', 'Families & support', 'Help inbox', 'Content', 'Settings & system', 'Guides'])
        ->assertDontSeeText('Lesson import guide');

    // Sentence case everywhere, and each list page is titled exactly as its sidebar item.
    $labels = collect(filament()->getPanel('admin')->getResources())->map(fn (string $r): string => $r::getNavigationLabel())
        ->merge(collect(filament()->getPanel('admin')->getPages())->map(fn (string $p): string => $p::getNavigationLabel()));
    foreach ($labels as $label) {
        $words = explode(' ', $label);
        foreach (array_slice($words, 1) as $word) {
            expect($word === 'AI' || $word === mb_strtolower($word))->toBeTrue("'{$label}' is not sentence case");
        }
    }
    expect($this->get(SupportTicketsResource::getUrl())->getContent())->toMatch('/<title>\s*Help inbox/');
    $homework = $this->get(HomeworkAssignmentResource::getUrl())->assertSeeText("What each class is set, and what's handed in.");
    expect($homework->getContent())->toMatch('/<title>\s*Homework\b/');
})->group('scenario:TD-02');

it('counts gap flags the way the pace badge does: a sprinter is "Sprint", not a gap', function () {
    $gap = tdChild('Gia Gap');
    $sprinter = tdChild('Sam Sprint');
    StudentJourney::whereIn('student_id', [$gap->id, $sprinter->id])->update(['pace_gap_flagged' => true]);
    StudentJourney::where('student_id', $sprinter->id)->update(['plan_mode' => StudentJourney::PLAN_SPRINT_1M]);

    $labelled = StudentJourney::all()->filter(fn (StudentJourney $j): bool => PlanOverview::paceStatus($j) === 'Gap flagged')->count();
    expect(TeachingToday::gapFlagged()->count())->toBe($labelled)->toBe(1)
        ->and(StudentPlanResource::getNavigationBadge())->toBe('1');
})->group('scenario:TD-02');

it('badges what is waiting in the sidebar', function () {
    expect(MarkingInbox::getNavigationBadge())->toBeNull()
        ->and(StudentPlanResource::getNavigationBadge())->toBeNull()
        ->and(SupportTicketsResource::getNavigationBadge())->toBeNull();

    $child = tdChild('Gia Gap');
    StudentJourney::where('student_id', $child->id)->update(['pace_gap_flagged' => true]);
    tdPaperWaiting($child);
    SupportTicket::factory()->create(['status' => SupportTicket::STATUS_OPEN]);

    expect(MarkingInbox::getNavigationBadge())->toBe('1')
        ->and(MarkingInbox::getNavigationBadgeColor())->toBe('warning')
        ->and(StudentPlanResource::getNavigationBadge())->toBe('1')
        ->and(SupportTicketsResource::getNavigationBadge())->toBe('1');
})->group('scenario:TD-02');

it('makes Today the home page: Smooth greets the teacher and shows the next class to join', function () {
    $fia = tdChild('Fia Foundation');
    StudentGuidedTime::create(['student_id' => $fia->id, 'day' => now()->toDateString(), 'active_seconds' => 300]);

    $this->get('/admin')->assertSuccessful()
        ->assertSee('data-testid="today-hero"', false)
        ->assertSee('data-testid="needs-you"', false)
        ->assertDontSee('fi-filament-info-widget', false)
        ->assertDontSee('fi-account-widget', false);

    $this->get('/admin')->assertDontSee('fi-header-heading', false);

    Livewire::test(TodayHero::class)
        ->assertSeeText('Monday 4 January')
        ->assertSeeText('Good evening, Isaac')
        ->assertSeeText('Calm seas')
        ->assertSeeText('Standards 3 & 4')
        ->assertSeeText('Today 5:15 pm · 1 student')
        ->assertSeeText('Starting soon')
        ->assertSeeText('Join class')
        ->assertSee(LiveClass::getUrl(), false);

    // Earlier in the day the card is just the next class.
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00', 'America/Port_of_Spain'));
    tdPaperWaiting($fia);
    app()->forgetScopedInstances();
    Livewire::test(TodayHero::class)
        ->assertSeeText('Good morning, Isaac')
        ->assertSeeText('1 thing needs you today.')
        ->assertSeeText('Next class')
        ->assertSeeText('Open class room')
        ->assertDontSeeText('Join class');
})->group('scenario:TD-03');

it('counts what needs the teacher, leaving out QA accounts, each a link', function () {
    $busy = tdChild('Bea Busy');
    $studious = tdChild('Sol Studious');
    $quiet = tdChild('Quin Quiet');
    $gap = tdChild('Gia Gap');
    $qa = tdChild('QA Kid', isTest: true);

    PracticeAttempt::factory()->create(['student_id' => $busy->id, 'module_id' => SyllabusModule::factory()->create()->id]);
    StudentGuidedTime::create(['student_id' => $studious->id, 'day' => now()->subDays(2)->toDateString(), 'active_seconds' => 900]);
    StudentGuidedTime::create(['student_id' => $quiet->id, 'day' => now()->subDays(9)->toDateString(), 'active_seconds' => 900]);
    StudentJourney::whereIn('student_id', [$gap->id, $qa->id])->update(['pace_gap_flagged' => true]);

    tdPaperWaiting($busy);
    tdPaperWaiting($studious)->update(['marked_at' => now(), 'mark' => '8/10']);
    $app = HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'App set', 'kind' => HomeworkAssignment::KIND_APP, 'due_on' => '2027-01-06']);
    HomeworkSubmission::create(['homework_assignment_id' => $app->id, 'student_id' => $quiet->id, 'submitted_at' => now()]);

    SupportTicket::factory()->count(2)->create(['status' => SupportTicket::STATUS_OPEN]);
    SupportTicket::factory()->create(['status' => SupportTicket::STATUS_RESOLVED]);

    // Quiet = Quin (only old activity) and Gia (none); Bea and Sol studied; the QA kid is left out.
    expect(app(TeachingToday::class)->needsYou())->toBe(['marking' => 1, 'gap' => 1, 'quiet' => 2, 'tickets' => 2]);

    $html = Livewire::test(NeedsYou::class)->assertSeeText('papers to mark')->html();
    $compact = preg_replace('/\s+/', ' ', $html);
    expect($compact)->toContain('href="'.MarkingInbox::getUrl().'"')
        ->and($compact)->toContain('href="'.StudentPlanResource::getUrl().'"')
        ->and($compact)->toContain('href="'.SupportTicketsResource::getUrl().'"')
        ->and($compact)->toMatch('/data-testid="needs-marking".*?ss-tile-count">1</')
        ->and($compact)->toMatch('/data-testid="needs-quiet".*?ss-tile-count">2</')
        ->and($compact)->toMatch('/data-testid="needs-tickets".*?ss-tile-count">2</');
})->group('scenario:TD-04');

it('counts as quiet only children who are meant to be studying, and lists them on Student logs', function () {
    $quiet = tdChild('Quin Quiet');
    tdChild('Pia Paused')->update(['paused_at' => now()]);
    tdChild('Pen Pending')->update(['pending_since' => now()->subWeeks(2)]);
    tdChild('Nina NotSetUp')->update(['onboarding_completed_at' => null]);
    tdChild('Nell NoPlan', journey: false);
    tdChild('Nia New')->forceFill(['created_at' => now()->subDays(3)])->save();

    expect(TeachingToday::quietStudents()->pluck('name')->all())->toBe(['Quin Quiet']);

    $html = Livewire::test(NeedsYou::class)->html();
    expect($html)->toContain('href="'.e(StudentLogs::getUrl(['quiet' => 1])).'"');

    $logs = Livewire::withQueryParams(['quiet' => 1])->test(StudentLogs::class);
    $list = str($logs->html())->after('data-testid="quiet-list"')->before('</section>')->toString();
    expect($list)->toContain('Quin Quiet')->not->toContain('Pia Paused')->not->toContain('Nia New');
    $logs->call('$set', 'studentId', $quiet->id)
        ->assertSet('studentId', $quiet->id);
})->group('scenario:TD-04');

it('shows each class at a glance: size, average Voyage ring and pace mix', function () {
    $this->seed(SyllabusModuleSeeder::class);
    $this->seed(ModulePrerequisiteSeeder::class);

    $ahead = tdChild('Ada Ahead', 'accelerated');
    $sprinter = tdChild('Sam Sprint', 'accelerated');
    $gap = tdChild('Gia Gap', 'accelerated');
    $noPlan = tdChild('Nell NoPlan', 'accelerated', journey: false);
    tdChild('QA Kid', 'accelerated', isTest: true);
    StudentJourney::where('student_id', $sprinter->id)->update(['plan_mode' => StudentJourney::PLAN_SPRINT_1M]);
    StudentJourney::where('student_id', $gap->id)->update(['pace_gap_flagged' => true]);
    foreach (SyllabusModule::orderBy('sequence_order')->take(3)->get() as $module) {
        StudentProgress::create(['student_id' => $ahead->id, 'module_id' => $module->id, 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);
    }

    $overview = app(PlanOverview::class);
    $expected = (int) round(collect([$ahead, $sprinter, $gap, $noPlan])
        ->avg(function (User $student) use ($overview): float {
            $voyage = $overview->voyage($student);

            return $voyage['done'] / $voyage['total'];
        }) * 100);
    expect($overview->voyage($ahead)['done'])->toBeGreaterThan(0);

    $snapshot = collect(app(TeachingToday::class)->classSnapshot())->keyBy('group');
    expect($snapshot['accelerated'])->toMatchArray([
        'students' => 4, 'on_track' => 1, 'gap' => 1, 'sprint' => 1, 'no_plan' => 1, 'voyage_percent' => $expected,
    ])->and($snapshot['foundation']['students'])->toBe(0);

    Livewire::test(ClassSnapshot::class)
        ->assertSee('data-testid="class-accelerated"', false)
        ->assertSeeText('Standard 5 — Accelerated')
        ->assertSeeText('4 students')
        ->assertSeeText('1 on track')
        ->assertSeeText('1 gap')
        ->assertSeeText('1 sprint')
        ->assertSee('stroke-dasharray="'.$expected.' '.(100 - $expected).'"', false)
        ->assertSee('href="'.e(Gradebook::getUrl(['group' => 'accelerated'])).'"', false);

    // The card opens the Gradebook on that class.
    Livewire::withQueryParams(['group' => 'accelerated'])->test(Gradebook::class)->assertSet('group', 'accelerated')->assertSeeText('Ada Ahead');
    Livewire::withQueryParams(['group' => 'nonsense'])->test(Gradebook::class)->assertSet('group', 'foundation');
})->group('scenario:TD-05');

it('charts the last seven days of guided study minutes', function () {
    $child = tdChild('Mia Minutes');
    $qa = tdChild('QA Kid', isTest: true);
    StudentGuidedTime::create(['student_id' => $child->id, 'day' => '2027-01-04', 'active_seconds' => 600]);
    StudentGuidedTime::create(['student_id' => $child->id, 'day' => '2027-01-02', 'active_seconds' => 1200]);
    StudentGuidedTime::create(['student_id' => $child->id, 'day' => '2026-12-27', 'active_seconds' => 6000]);
    StudentGuidedTime::create(['student_id' => $qa->id, 'day' => '2027-01-04', 'active_seconds' => 6000]);

    $week = app(TeachingToday::class)->weeklyMinutes();

    expect($week)->toHaveCount(7)
        ->and(array_column($week, 'label'))->toBe(['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'])
        ->and(array_column($week, 'minutes'))->toBe([0, 0, 0, 0, 20, 0, 10]);

    Livewire::test(WeeklyActivityChart::class)->assertSuccessful()->assertSeeText('This week at sea');
})->group('scenario:TD-06');

it('keeps the Today dashboard to admins', function () {
    $this->get('/admin')->assertSuccessful();

    $this->actingAs(User::factory()->create(['role' => 'guardian']));
    $this->get('/admin')->assertForbidden();

    $this->actingAs(User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]));
    $this->get('/admin')->assertForbidden();
})->group('scenario:TD-07');

it('shows each child in the Gradebook as a phone-sized card with her ring, plan and pace', function () {
    $this->seed(SyllabusModuleSeeder::class);
    $this->seed(ModulePrerequisiteSeeder::class);
    $child = tdChild('Vera Voyage', 'accelerated');
    $first = SyllabusModule::orderBy('sequence_order')->first();
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $first->id, 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);
    $unplaced = tdChild('Uma Unplaced', 'accelerated', journey: false);

    $html = Livewire::test(Gradebook::class)
        ->set('group', 'accelerated')
        ->assertSeeText('Island 1')
        ->assertSeeText('Full syllabus')
        ->assertSeeText('Usual pace')
        ->assertDontSeeText('Standard cap')
        ->assertSeeText('Isle 1')
        ->assertSeeText('Plan & minutes')
        ->assertSeeText('Add note')
        ->assertSeeText('No plan yet (placement check not done).')
        ->html();

    $card = str($html)->after('data-testid="student-card-'.$child->id.'"')->before('</article>')->toString();
    expect($card)->toMatch('/class="ss-avatar"[^>]*>\s*V\s*</')
        ->and($card)->toContain('class="ss-ring"')
        ->and($card)->toContain('ss-badge--plain')
        ->and($card)->toContain('<details class="ss-menu"')
        ->and($card)->toContain('wire:confirm="Raise Vera Voyage')
        ->and($card)->toContain('wire:model="notes.'.$child->id.'"')
        ->and($html)->not->toContain("This week's notes to parents")
        ->and($html)->not->toContain('Strong week on fractions')
        ->and($html)->toContain('data-testid="student-card-'.$unplaced->id.'"');

    // The card grid drops to one column on a narrow phone.
    expect(file_get_contents(public_path(AdminPanelProvider::THEME_STYLESHEET)))
        ->toContain('grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr))');
})->group('scenario:TD-08');

it('gives the teaching pages one header: icon tile and a one-line subtitle', function () {
    foreach ([LiveClass::class, MarkingInbox::class, Gradebook::class, Crews::class, StudentLogs::class, ListUsers::class, ListStudentPlans::class, ListWeeklyTargets::class, ListHomeworkAssignments::class, ListSupportTickets::class, ListContactMessages::class, ListOnboardingCalls::class] as $page) {
        $instance = new $page;
        expect($instance->getHeading()->toHtml())->toContain('ss-page-heading-icon')
            ->and($instance->getSubheading())->not->toBeEmpty()
            ->and(str_word_count((string) $instance->getSubheading()))->toBeLessThanOrEqual(12);
    }

    Livewire::test(MarkingInbox::class)->assertSeeText('Paper homework waiting for your mark, oldest first.');
})->group('scenario:TD-08');

it('tidies the busiest tables: default sort, search, badges, phone columns and a Smooth empty state', function () {
    tdChild('Tara Table');

    Livewire::test(ListUsers::class)
        ->assertTableColumnExists('role', fn ($column): bool => $column->isBadge())
        ->assertTableColumnExists('parent.name', fn ($column): bool => $column->getVisibleFrom() === 'md')
        ->searchTable('Tara')
        ->assertCanSeeTableRecords(User::where('name', 'Tara Table')->get())
        ->assertCanNotSeeTableRecords(User::where('name', 'Isaac Admin')->get());

    expect(Livewire::test(ListUsers::class)->instance()->getTable()->getDefaultSortColumn())->toBe('created_at')
        ->and(Livewire::test(ListWeeklyTargets::class)->instance()->getTable()->getDefaultSortColumn())->toBe('week_start_date')
        ->and(Livewire::test(ListHomeworkAssignments::class)->instance()->getTable()->getDefaultSortColumn())->toBe('due_on');

    Livewire::test(ListHomeworkAssignments::class)
        ->assertTableColumnExists('to_mark', fn ($column): bool => $column->isBadge())
        ->assertTableColumnExists('handed_in', fn ($column): bool => $column->getVisibleFrom() === 'md');
    Livewire::test(ListSupportTickets::class)
        ->assertTableColumnExists('url', fn ($column): bool => $column->isToggledHiddenByDefault());
    Livewire::test(ListStudentPlans::class)
        ->assertTableColumnExists('exam_date', fn ($column): bool => $column->getVisibleFrom() === 'md');

    // Empty: Smooth and one line — "nothing yet" when there is nothing, "no matches" for a search.
    Livewire::test(ListSupportTickets::class)
        ->assertSee('images/voyage/companion/smooth.webp', false)
        ->assertSeeText('No help tickets')
        ->assertSeeText(TableEmptyState::NOTHING_YET);
    Livewire::test(ListUsers::class)
        ->searchTable('Nobody By This Name')
        ->assertSeeText(TableEmptyState::NO_MATCHES_HEADING)
        ->assertSeeText(TableEmptyState::NO_MATCHES)
        ->assertDontSeeText('No accounts yet');
    Livewire::test(ListStudentPlans::class)
        ->filterTable('on_sprint')
        ->assertSeeText(TableEmptyState::NO_MATCHES_HEADING);

    // Every table stacks into cards on a phone; people show their initial.
    expect(Livewire::test(ListUsers::class)->instance()->getTable()->isStackedOnMobile())->toBeTrue();
    Livewire::test(ListUsers::class)->assertSee('ss-avatar ss-avatar--sm', false);

    // Classes read by name, not by key.
    User::where('name', 'Tara Table')->update(['class_group' => 'accelerated']);
    Livewire::test(ListUsers::class)->searchTable('Tara')->assertSeeText('Standard 5 — Accelerated');
})->group('scenario:TD-09');

it('keeps help tickets inside their card: few columns, actions in one 44px menu', function () {
    $ticket = SupportTicket::factory()->create(['status' => SupportTicket::STATUS_OPEN, 'message' => str_repeat('A long message about the app. ', 10)]);

    $table = Livewire::test(ListSupportTickets::class)->instance()->getTable();
    $visibleOnPhone = collect($table->getColumns())->filter(fn ($c): bool => $c->getVisibleFrom() === null && ! $c->isToggledHiddenByDefault())->keys()->values()->all();
    expect($visibleOnPhone)->toBe(['status', 'user.name', 'message', 'created_at'])
        ->and($table->getRecordActions())->toHaveCount(1)
        ->and($table->getRecordActions()[0])->toBeInstanceOf(ActionGroup::class)
        ->and($table->getColumn('message')->canWrap())->toBeTrue();

    Livewire::test(ListSupportTickets::class)
        ->callAction(TestAction::make('triage')->table($ticket));
    expect($ticket->fresh()->status)->toBe(SupportTicket::STATUS_TRIAGED);
    expect(file_get_contents(public_path(AdminPanelProvider::THEME_STYLESHEET)))->toContain('.fi-ta-actions .fi-icon-btn');
})->group('scenario:TD-09');

it('runs the live class from a phone: Now card, the class as chips, a nudge sheet', function () {
    $joined = tdChild('Jo Joined');
    tdChild('Al Away');
    config(['classes.groups.foundation.meeting_url' => null]);
    Carbon::setTestNow(Carbon::parse('2027-01-04 17:20', 'America/Port_of_Spain'));
    $session = app(ClassTimetable::class)->sessionOn('foundation');

    $page = Livewire::test(LiveClass::class)->set('group', 'foundation');
    $page->assertSee('data-testid="lc-now"', false)
        ->assertSeeText('Running now')
        ->assertSeeText('Al Away')
        ->assertSeeText('Not yet arrived')
        ->assertSee('class="ss-avatar"', false)
        ->assertSeeText('Cancel a class')
        ->assertSee('ss-card--danger', false)
        ->assertDontSee('<details', false)
        ->assertDontSee('lc-sheet is-open', false);

    $page->call('nudgeStudent', $joined->id)->assertSee('lc-sheet is-open', false)->assertSeeText('Send privately');
    expect(file_get_contents(public_path(AdminPanelProvider::THEME_STYLESHEET)))->toContain('.lc-sheet.is-open');
})->group('scenario:TD-10');

it('reads pace in the same plain words on Student plans and the Gradebook', function () {
    $steady = tdChild('Sia Steady');
    $gap = tdChild('Gia Gap');
    StudentJourney::where('student_id', $gap->id)->update(['pace_gap_flagged' => true]);

    expect(PlanOverview::paceLabel('Standard cap'))->toBe('Usual pace')
        ->and(PlanOverview::paceLabel('Gap flagged'))->toBe('Behind pace')
        ->and(PlanOverview::paceLabel('Gap answered'))->toBe('Behind · parent replied')
        ->and(PlanOverview::paceLabel('Sprint'))->toBe('Sprint')
        ->and(PlanOverview::paceColor('Gap flagged'))->toBe('warning')
        ->and(PlanOverview::paceTone('Standard cap'))->toBe('plain');

    Livewire::test(ListStudentPlans::class)
        ->assertTableColumnFormattedStateSet('pace', 'Usual pace', StudentJourney::where('student_id', $steady->id)->first())
        ->assertTableColumnFormattedStateSet('pace', 'Behind pace', StudentJourney::where('student_id', $gap->id)->first())
        ->assertDontSeeText('Standard cap')
        ->assertDontSeeText('Gap flagged');

    Livewire::test(Gradebook::class)->set('group', 'foundation')
        ->assertSeeText('Usual pace')
        ->assertSeeText('Behind pace')
        ->assertDontSeeText('Gap flagged');
})->group('scenario:TD-11');

it('counts the same children in a class on Today, Live class and the Gradebook', function () {
    $ina = tdChild('Ina In');
    $abe = tdChild('Abe Also');
    tdChild('QA Kid', isTest: true);
    tdChild('Pia Paused')->update(['paused_at' => now()]);
    tdChild('Pen Pending')->update(['pending_since' => now()->subDay()]);
    Carbon::setTestNow(Carbon::parse('2027-01-04 17:20', 'America/Port_of_Spain'));
    expect(app(ClassTimetable::class)->sessionOn('foundation'))->not->toBeNull();

    $today = app(TeachingToday::class);
    $snapshot = collect($today->classSnapshot())->keyBy('group')['foundation'];
    $live = Livewire::test(LiveClass::class)->set('group', 'foundation');
    $gradebook = Livewire::test(Gradebook::class)->set('group', 'foundation');
    $ids = [$abe->id, $ina->id];

    expect($snapshot['students'])->toBe(2)
        ->and($snapshot['on_track'])->toBe(2)
        ->and($today->nextClass()['students'])->toBe(2)
        ->and($live->instance()->tiles()->pluck('id')->all())->toBe($ids)
        ->and(array_keys($live->instance()->studentNames()))->toBe($ids)
        ->and($gradebook->instance()->rows()->pluck('id')->all())->toBe($ids)
        ->and($gradebook->instance()->planRows->pluck('id')->all())->toBe($ids);
    $live->assertDontSeeText('QA Kid')->assertDontSeeText('Pia Paused')->assertDontSeeText('Pen Pending');

    // Cancelling a class tells only those two families.
    $this->mock(ClassNotifier::class)->shouldReceive('cancelled')->twice();
    $live->set('cancelDate', '2027-01-04')->call('cancelClass')->assertHasNoErrors();
})->group('scenario:TD-12');

it('shows each plan\'s class by the timetable\'s placement rule', function () {
    $placed = tdChild('Pat Placed', 'accelerated');
    $byYear = tdChild('Yara Year', 'foundation');
    $byYear->update(['class_group' => null, 'target_sea_year' => (int) config('classes.groups.accelerated.sea_year', 2027)]);
    $expected = app(ClassTimetable::class)->name('accelerated');

    Livewire::test(ListStudentPlans::class)
        ->assertTableColumnFormattedStateSet('class', 'Standard 5 — Accelerated', StudentJourney::where('student_id', $placed->id)->first())
        ->assertTableColumnFormattedStateSet('class', $expected, StudentJourney::where('student_id', $byYear->id)->first());
})->group('scenario:TD-13');

it('titles every admin page in sentence case under its icon heading, without redundant breadcrumbs', function () {
    foreach ([ListCapReviews::class => 'Cap review', ListPushDeliveries::class => 'Push log', PacingSettings::class => 'Pacing settings'] as $page => $title) {
        $instance = new $page;
        expect((string) $instance->getTitle())->toBe($title)
            ->and($instance->getHeading()->toHtml())->toContain('ss-page-heading-icon')
            ->and($instance->getSubheading())->not->toBeEmpty();
    }
    foreach ([LessonCreationGuide::class, LessonImportGuide::class] as $guide) {
        expect((new $guide)->getHeading()->toHtml())->toContain('ss-page-heading-icon');
    }

    $this->get(CapReviewResource::getUrl())->assertSuccessful()->assertDontSeeText('Cap Reviews');
    $this->get(PushDeliveriesResource::getUrl())->assertSuccessful()->assertDontSeeText('Push Deliveries');
    expect((new ListCapReviews)->getBreadcrumbs())->toBe([]);

    // Every resource's breadcrumb is its sidebar name; edit/create titles are sentence case.
    foreach (filament()->getPanel('admin')->getResources() as $resource) {
        expect($resource::getBreadcrumb())->toBe($resource::getNavigationLabel());
        foreach (array_slice(explode(' ', $resource::getTitleCaseModelLabel()), 1) as $word) {
            expect($word === 'AI' || $word === mb_strtolower($word))->toBeTrue("'{$resource::getTitleCaseModelLabel()}' is not sentence case");
        }
    }
    $child = tdChild('Eve Edit');
    expect(array_values(Livewire::test(EditUser::class, ['record' => $child->id])->instance()->getBreadcrumbs()))->toBe(['Users', 'Eve Edit', 'Edit']);

    // Pacing settings speaks plainly and offers the cap report as a button.
    $settings = Livewire::test(PacingSettings::class)
        ->assertDontSeeText('php artisan')
        ->assertSeeText('Who would change?')
        ->mountAction('capPreview')
        ->assertActionMounted('capPreview');
    expect($settings->instance()->capChanges())->toBe([]);
})->group('scenario:TD-14');

it('puts open help tickets first and reads every call status in plain words', function () {
    $resolved = SupportTicket::factory()->create(['status' => SupportTicket::STATUS_RESOLVED, 'created_at' => now()]);
    $open = SupportTicket::factory()->create(['status' => SupportTicket::STATUS_OPEN, 'created_at' => now()->subWeek()]);
    $triaged = SupportTicket::factory()->create(['status' => SupportTicket::STATUS_TRIAGED, 'created_at' => now()->subDays(3)]);
    $newerOpen = SupportTicket::factory()->create(['status' => SupportTicket::STATUS_OPEN, 'created_at' => now()->subDay()]);

    Livewire::test(ListSupportTickets::class)
        ->assertCanSeeTableRecords([$newerOpen, $open, $triaged, $resolved], inOrder: true);

    $call = OnboardingCall::create([
        'parent_name' => 'Bo Booked', 'email' => 'bo@example.com', 'phone' => '868-555-0101',
        'call_date' => now()->addDay()->toDateString(), 'call_time' => '17:30', 'status' => 'booked',
    ]);
    expect(OnboardingCall::statusLabel('booked'))->toBe('Booked')
        ->and(OnboardingCall::statusColor('booked'))->toBe('warning')
        ->and(OnboardingCall::statusColor('confirmed'))->toBe('info');
    Livewire::test(ListOnboardingCalls::class)
        ->assertTableColumnFormattedStateSet('status', 'Booked', $call);
})->group('scenario:TD-15');

it('fits Student plans and Onboarding calls on a laptop and gives phone controls 44px', function () {
    $visibleAt = fn ($table, array $breakpoints): array => collect($table->getColumns())
        ->filter(fn ($c): bool => ! $c->isToggledHiddenByDefault() && (in_array($c->getVisibleFrom(), $breakpoints, true)))
        ->keys()->values()->all();
    $upToLg = [null, 'sm', 'md', 'lg'];

    $plans = Livewire::test(ListStudentPlans::class)->instance()->getTable();
    expect($visibleAt($plans, $upToLg))->toBe(['student.name', 'class', 'plan_mode', 'pace', 'tailored_weekly_cap', 'daily_minutes', 'exam_date'])
        ->and($plans->getColumn('needed_weekly_pace')->isToggledHiddenByDefault())->toBeTrue()
        ->and($plans->getColumn('actual_weekly_pace')->isToggledHiddenByDefault())->toBeTrue();

    $calls = Livewire::test(ListOnboardingCalls::class)->instance()->getTable();
    expect($visibleAt($calls, $upToLg))->toBe(['call_date', 'parent_name', 'phone', 'child_standard', 'status'])
        ->and($calls->getColumn('notes')->getVisibleFrom())->toBe('2xl');

    $css = file_get_contents(public_path(AdminPanelProvider::THEME_STYLESHEET));
    expect($css)->toContain('.fi-ta-header-toolbar .fi-icon-btn')
        ->and($css)->toContain('.fi-header-actions-ctn .fi-btn')
        ->and($css)->toContain('.fi-input-wrp-actions .fi-icon-btn');
})->group('scenario:TD-16');

it('lays the phone lists out as cards: targets by child, people as avatar and chips', function () {
    $ada = tdChild('Ada Aim');
    $modules = SyllabusModule::factory()->count(3)->create();
    $week = Carbon::today()->startOfWeek()->toDateString();
    foreach ($modules as $i => $module) {
        WeeklyTarget::create(['student_id' => $ada->id, 'module_id' => $module->id, 'week_start_date' => $week, 'is_completed' => $i === 0]);
    }

    $targets = Livewire::test(ListWeeklyTargets::class);
    $table = $targets->instance()->getTable();
    expect($table->getDefaultGroup()?->getColumn())->toBe('student.name')
        ->and($table->getExtraAttributes()['class'] ?? '')->toContain('ss-group-cards')
        ->and($table->getColumn('is_completed')->getFalseIcon())->not->toBe('heroicon-o-x-circle');
    $targets->assertSeeText('Ada Aim')
        ->assertSeeText('Week of '.Carbon::parse($week)->format('j M').' · 1 of 3 done');

    foreach ([ListUsers::class, ListStudentPlans::class, ListCapReviews::class, ListPushDeliveries::class] as $page) {
        expect(Livewire::test($page)->instance()->getTable()->getExtraAttributes()['class'] ?? '')->toContain('ss-chip-cards');
    }
    expect(file_get_contents(public_path(AdminPanelProvider::THEME_STYLESHEET)))
        ->toContain('.ss-chip-cards .fi-ta-table-stacked-on-mobile .fi-ta-cell-label { display: none; }');
})->group('scenario:TD-17');

it('lists children who joined above those who have not, stuck children first', function () {
    $amy = tdChild('Amy Away');
    $zoe = tdChild('Zoe Joined');
    $sid = tdChild('Sid Stuck');
    Carbon::setTestNow(Carbon::parse('2027-01-04 17:20', 'America/Port_of_Spain'));
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    app(LiveClassroom::class)->join($zoe, $session);
    app(LiveClassroom::class)->join($sid, $session);
    $module = SyllabusModule::factory()->create();
    foreach (range(1, 3) as $n) {
        PracticeAttempt::factory()->create(['student_id' => $sid->id, 'module_id' => $module->id, 'is_correct' => false]);
    }

    expect(app(LiveClassroom::class)->tiles($session, stuckFirst: true)->pluck('name')->all())->toBe(['Sid Stuck', 'Zoe Joined', 'Amy Away'])
        ->and(app(LiveClassroom::class)->tiles($session)->pluck('name')->all())->toBe(['Sid Stuck', 'Zoe Joined', 'Amy Away']);

    // Stuck first off: everyone who joined, by name, then those not yet arrived.
    PracticeAttempt::factory()->create(['student_id' => $sid->id, 'module_id' => $module->id, 'is_correct' => true]);
    app(LiveClassroom::class)->join($amy, $session);
    expect(app(LiveClassroom::class)->tiles($session)->pluck('name')->all())->toBe(['Amy Away', 'Sid Stuck', 'Zoe Joined']);
})->group('scenario:TD-18');
