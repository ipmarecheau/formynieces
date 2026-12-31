<?php

use App\Livewire\GuardianAccount;
use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianFamily;
use App\Livewire\GuardianProgress;
use App\Models\GuardianProfile;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentGuidedTime;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingSubmission;
use App\Notifications\PaceWarningNotification;
use App\Notifications\WeeklyParentDigestNotification;
use App\Services\Guardian\ChildProgressReport;
use App\Services\Guardian\GuardianActionList;
use App\Services\Guardian\NotificationRouting;
use App\Services\LlmService;
use App\Services\Pacing\PaceCalculator;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

function puGuardian(array $profile = []): User
{
    $guardian = User::factory()->create(['role' => 'guardian', 'name' => 'Maria Thomas', 'email_verified_at' => now()]);
    GuardianProfile::factory()->onboarded()->create(['user_id' => $guardian->id, 'relationship' => 'mother'] + $profile);

    return $guardian;
}

/** A child with a running plan, a week of topics (Maths and English), and one marked essay. */
function puChild(User $guardian, string $name = 'Kemar Thomas', array $intake = []): User
{
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => $name, 'onboarding_completed_at' => now(), 'guardian_intake' => $intake + ['goals' => [], 'worries' => []]]);
    // On course: the week's topics are not due yet (pacing week 3 of a journey that starts this week).
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => Carbon::today()->startOfWeek()->toDateString(), 'exam_date' => Carbon::today()->addWeeks(26)->toDateString()]);
    $week = Carbon::today()->startOfWeek()->toDateString();
    foreach ([['ELA', 'Grammar: Nouns'], ['Math', 'Fractions: Halves'], ['ELA', 'Grammar: Verbs'], ['Math', 'Number: Place Value']] as $i => [$subject, $topic]) {
        $m = SyllabusModule::factory()->create(['subject' => $subject, 'pacing_week' => 3, 'topic' => $topic, 'sequence_order' => $i + 1]);
        WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $m->id, 'week_start_date' => $week, 'is_completed' => $i === 0]);
        if ($i === 0) {
            StudentProgress::create(['student_id' => $child->id, 'module_id' => $m->id, 'status' => 'mastered']);
        }
    }

    return $child;
}

/** Visible words in the page's main column, with styles, scripts and svg removed. */
function puWords(string $html, ?string $until = null): int
{
    $main = preg_match('#<main class="gb-main">(.*)</main>#s', $html, $m) ? $m[1] : $html;
    if ($until !== null && ($cut = strpos($main, $until)) !== false) {
        $main = substr($main, 0, $cut);
    }
    $main = preg_replace(['#<style.*?</style>#s', '#<script.*?</script>#s', '#<svg.*?</svg>#s', '#<details.*?</details>#s'], ' ', $main);
    $text = html_entity_decode(strip_tags($main));

    return str_word_count(preg_replace('/[^\p{L}\p{N}\s\']/u', ' ', $text));
}

// ── PU-01 ────────────────────────────────────────────────────────────────

it('greets the parent by name and shows a chip per child with a status dot, plus an add chip — even for one child', function () {
    $guardian = puGuardian(['salutation' => 'Ms Thomas']);
    puChild($guardian);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertOk()
        ->assertSeeText('Ms Thomas')
        ->assertSee('Choose a child', false)
        ->assertSee('class="dot good"', false)
        ->assertSee('aria-label="Add a child"', false);
})->group('scenario:PU-01');

it('marks a paused child grey and a child who needs the parent amber', function () {
    $guardian = puGuardian();
    puChild($guardian)->forceFill(['paused_at' => now()])->save();
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'New Kid']);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertSee('class="dot rest"', false)
        ->assertSee('class="dot needs"', false);
})->group('scenario:PU-01');

// ── PU-02 ────────────────────────────────────────────────────────────────

it('lists what needs the parent in urgency order, at most three, and hides the card when nothing does', function () {
    $guardian = puGuardian();
    $child = puChild($guardian);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->assertDontSeeText('Needs you');

    // A new child who hasn't signed in, plus unfinished setup → two rows, sign-in first.
    $guardian->guardianProfile->update(['answered' => []]);
    $kid = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Ana Thomas']);
    $items = app(GuardianActionList::class)->for($guardian->fresh(), $kid, app(ChildProgressReport::class)->for($kid));
    expect(array_column($items, 'key'))->toBe(['login', 'setup'])
        ->and(count($items))->toBeLessThanOrEqual(GuardianActionList::MAX);
})->group('scenario:PU-02');

it('answers the pace decision from a bottom sheet on Home — the same answer Progress records', function () {
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00'));
    config(['pacing.tailored_cap' => true, 'pacing.sprints_enabled' => false]);
    $guardian = puGuardian();
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Pia Student', 'onboarding_completed_at' => now()]);
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => today()->subWeeks(6)->toDateString(), 'exam_date' => today()->addWeeks(12)->toDateString()]);
    for ($i = 1; $i <= 50; $i++) {
        $m = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => (int) ceil($i / 3), 'sequence_order' => $i]);
        if ($i <= 7) {
            StudentProgress::create(['student_id' => $child->id, 'module_id' => $m->id, 'status' => 'mastered', 'mastered_at' => today()->subWeeks(10), 'confirmed_at' => today()->subWeeks(10)]);
        } elseif ($i <= 10) {
            StudentProgress::create(['student_id' => $child->id, 'module_id' => $m->id, 'status' => 'mastered', 'mastered_at' => today()->subDays(5), 'confirmed_at' => today()->subDays(5)]);
        }
    }

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        ->assertSeeText('Pace: needs a decision')
        ->assertSeeText('Choose a pace')               // the hero's one button…
        ->assertDontSeeText('Choose a pace for Pia')   // …and not again in Needs you
        ->call('openSheet', 'pace')
        ->assertSeeText('Focus on what fits')
        ->assertSeeText('Needed')                      // P4: needed vs lately as two bars, whole numbers
        ->assertSeeText('4/wk')
        ->assertSeeText('1/wk')
        ->assertDontSeeText('Sprint the big topics') // sprints are switched off
        ->call('answerPaceGap', 'accept_partial')
        ->assertSet('sheet', null)
        ->assertDontSeeText('Choose a pace');

    expect($child->studentJourney->fresh()->pace_gap_choice)->toBe(StudentJourney::GAP_ACCEPT_PARTIAL);

    // Switched off: no pace decision anywhere on Home (switch-off parity).
    config(['pacing.tailored_cap' => false]);
    $child->studentJourney->update(['pace_gap_choice' => null, 'pace_gap_choice_at' => null]);
    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->assertDontSeeText('Choose a pace');
})->group('scenario:PU-02');

// ── PU-03 ────────────────────────────────────────────────────────────────

it('shows the hero ring, this week in tiles, the road to SEA and coming up — and none of the old duplicates or method notes', function () {
    $guardian = puGuardian();
    $child = puChild($guardian);
    WritingSubmission::factory()->create(['student_id' => $child->id, 'scored_at' => now(), 'content_score' => 7, 'language_score' => 7, 'grammar_score' => 7, 'organisation_score' => 7]);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertOk()
        ->assertSeeText('of 13 islands')
        ->assertSeeText('On course')
        ->assertSeeText('This week')
        ->assertSeeText('1/4')
        ->assertSeeText('+1 more')
        ->assertSeeText('Road to SEA')
        ->assertSeeText('Full syllabus')
        ->assertSeeText('Coming up')
        ->assertSeeText('7 / 10 avg')
        ->assertDontSeeText('Topics mastered')
        ->assertDontSeeText('Exam-style practice questions')
        ->assertDontSeeText('Plan checked')
        ->assertDontSeeText('What the marker told')
        ->assertDontSeeText('not a predicted SEA score');
})->group('scenario:PU-03');

// ── PU-07 ────────────────────────────────────────────────────────────────

it('keeps Home within its word budget', function () {
    $guardian = puGuardian();
    $child = puChild($guardian, 'Kemar Thomas', ['goals' => ['maths']]);
    puChild($guardian, 'Ana Thomas');
    WritingSubmission::factory()->create(['student_id' => $child->id, 'scored_at' => now(), 'content_score' => 6, 'language_score' => 7, 'grammar_score' => 8, 'organisation_score' => 6]);

    $html = $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$child->id)->assertOk()->getContent();

    expect(puWords($html, 'class="h-sec"'))->toBeLessThanOrEqual(60)
        ->and(puWords($html))->toBeLessThanOrEqual(160)
        ->and(puWords($html))->toBeGreaterThan(30); // the counter is really reading the page
})->group('scenario:PU-07');

// ── PU-08 ────────────────────────────────────────────────────────────────

it('personalises Home: Maths first for a Maths goal, writing first for a writing goal, softer words for a confidence goal', function () {
    $guardian = puGuardian();
    $maths = puChild($guardian, 'Kemar Thomas', ['goals' => ['maths', 'confidence']]);

    $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$maths->id)
        ->assertSeeInOrder(['Fractions: Halves', 'Grammar: Nouns'])
        ->assertSeeText('so Maths shows first here');

    $writer = puChild($guardian, 'Ana Thomas', ['goals' => ['reading_writing']]);
    WritingSubmission::factory()->create(['student_id' => $writer->id, 'scored_at' => now(), 'content_score' => 7, 'language_score' => 7, 'grammar_score' => 7, 'organisation_score' => 7]);
    $html = $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$writer->id)->getContent();
    $coming = substr($html, strpos($html, 'aria-label="Coming up"'));
    expect(strpos($coming, 'Writing'))->toBeLessThan(strpos($coming, 'Homework') ?: PHP_INT_MAX);

    // Behind + a confidence goal → the softer headline.
    $soft = puChild($guardian, 'Zed Thomas', ['goals' => ['confidence']]);
    $soft->studentJourney->update(['journey_start' => today()->subWeeks(20)->toDateString()]);
    $view = $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$soft->id);
    $view->assertDontSeeText('Zed is behind the plan')->assertDontSee('% right');
})->group('scenario:PU-08');

// ── PU-04 ────────────────────────────────────────────────────────────────

it('has Home, Progress, Class and Family in the nav, with settings under Family and pause on Progress', function () {
    $guardian = puGuardian();
    $child = puChild($guardian);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertSeeInOrder([route('guardian.dashboard'), route('guardian.progress'), route('guardian.class'), route('guardian.family')], false)
        ->assertDontSeeText('Settings');

    $this->get(route('guardian.family'))->assertOk()
        ->assertSee(route('guardian.children'), false)          // each child's login
        ->assertSee(route('guardian.account').'#updates', false)
        ->assertSee(route('guardian.account').'#billing', false);

    $this->get(route('guardian.progress'))->assertOk()->assertSeeText('Pause or retake');
    $this->get(route('guardian.account'))->assertOk()->assertDontSeeText('Pause or retake');
})->group('scenario:PU-04');

it('lets the parent pick the other parent\'s relationship from the same list as the wizard', function () {
    $guardian = puGuardian();
    puChild($guardian);

    Livewire::actingAs($guardian)->test(GuardianFamily::class)
        ->set('coName', 'Marcus Thomas')->set('coEmail', 'marcus@example.com')->set('coRelationship', 'not-a-relationship')
        ->call('addCoParent')
        ->assertHasErrors(['coRelationship'])
        ->set('coRelationship', 'grandparent')
        ->call('addCoParent')
        ->assertHasNoErrors();

    $this->actingAs($guardian)->get(route('guardian.family'))->assertSeeText('Grandparent');
})->group('scenario:PU-04');

// ── PU-05 / PU-06 ────────────────────────────────────────────────────────

it('groups Progress by the parent\'s questions with one pace card of three tabs', function () {
    $guardian = puGuardian();
    puChild($guardian);

    $this->actingAs($guardian)->get(route('guardian.progress'))->assertOk()
        ->assertSeeInOrder(['On pace for SEA?', 'Where they need help', 'What they', 'Writing', 'Pause or retake'])
        ->assertSee('data-testid="pace-card"', false)
        ->assertSee('id="pt-pace"', false)
        ->assertSee('id="pt-plan"', false)
        ->assertSee('id="pt-est"', false);

    expect(substr_count($this->get(route('guardian.progress'))->getContent(), 'data-testid="pace-card"'))->toBe(1);
})->group('scenario:PU-05');

it('uses the plain words: confirming, focus on what fits, and sprint the big topics only when sprints are on', function () {
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00'));
    config(['pacing.tailored_cap' => true, 'pacing.sprints_enabled' => true]);
    $guardian = puGuardian();
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Pia Student', 'onboarding_completed_at' => now()]);
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => today()->subWeeks(6)->toDateString(), 'exam_date' => today()->addWeeks(12)->toDateString()]);
    for ($i = 1; $i <= 50; $i++) {
        $m = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => (int) ceil($i / 3), 'sequence_order' => $i]);
        if ($i <= 10) {
            $at = $i <= 7 ? today()->subWeeks(10) : today()->subDays(5);
            StudentProgress::create(['student_id' => $child->id, 'module_id' => $m->id, 'status' => 'mastered', 'mastered_at' => $at, 'confirmed_at' => $at]);
        }
    }

    Livewire::actingAs($guardian)->test(GuardianProgress::class)
        ->assertSeeText('Focus on what fits')
        ->assertSeeText('Sprint the big topics')
        ->assertDontSeeText('Accept partial coverage')
        ->assertDontSeeText('Narrow the focus')
        ->assertDontSeeText('being checked');

    config(['pacing.sprints_enabled' => false]);
    Livewire::actingAs($guardian)->test(GuardianProgress::class)
        ->assertSeeText('Focus on what fits')
        ->assertDontSeeText('Sprint the big topics');
})->group('scenario:PU-06');

// ── PU-07 (Progress) ─────────────────────────────────────────────────────

it('keeps the top of Progress within its word budget', function () {
    $guardian = puGuardian();
    puChild($guardian);

    $html = $this->actingAs($guardian)->get(route('guardian.progress'))->assertOk()->getContent();

    expect(puWords($html, 'id="help"'))->toBeLessThanOrEqual(120)
        ->and(puWords($html, 'id="help"'))->toBeGreaterThan(10);
})->group('scenario:PU-07');

// ── PU-09 ────────────────────────────────────────────────────────────────

it('tells the AI note what the family cares about', function () {
    $guardian = puGuardian();
    $child = puChild($guardian, 'Kemar Thomas', ['goals' => ['maths'], 'worries' => ['sea_anxiety' => 'yes']]);
    PracticeAttempt::factory()->count(12)->create(['student_id' => $child->id]);

    $prompts = [];
    $llm = Mockery::mock(LlmService::class);
    $llm->shouldReceive('complete')->andReturnUsing(function (string $system, string $user) use (&$prompts) {
        $prompts[] = $user;

        return 'Kemar had a steady week in Maths.';
    });
    $this->instance(LlmService::class, $llm);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->call('loadAiSummary')
        ->assertSet('aiSummary', 'Kemar had a steady week in Maths.');

    expect(implode(' ', $prompts))->toContain('About this family')
        ->toContain('parent goal: catch up in maths')
        ->toContain('parent worry (yes): worries about the sea exam')
        ->toContain("written for the child's mum");
})->group('scenario:PU-09');

// ── PU-10 ────────────────────────────────────────────────────────────────

it('routes parent emails by the chosen channels and cadence, and keeps the old behaviour for parents never asked', function () {
    $never = User::factory()->create(['role' => 'guardian']);
    $weekly = puGuardian(['update_channels' => ['email'], 'digest_frequency' => GuardianProfile::DIGEST_WEEKLY]);
    $needsMe = puGuardian(['update_channels' => ['email'], 'digest_frequency' => GuardianProfile::DIGEST_NEEDS_ME]);
    $pushOnly = puGuardian(['update_channels' => ['push'], 'digest_frequency' => GuardianProfile::DIGEST_DAILY, 'salutation' => 'Ms T']);

    $digest = new WeeklyParentDigestNotification([]);
    expect($digest->via($never))->toBe(['mail'])
        ->and($digest->via($weekly))->toBe(['mail'])
        ->and($digest->via($needsMe))->toBe([])
        ->and($digest->via($pushOnly))->toBe([]);

    $R = NotificationRouting::class;
    expect($R::wants($never, $R::DAILY_SUMMARY, 'email'))->toBeTrue()
        ->and($R::wants($weekly, $R::DAILY_SUMMARY, 'email'))->toBeFalse()
        ->and($R::wants($pushOnly, $R::DAILY_SUMMARY, 'push'))->toBeTrue()
        ->and($R::wants($needsMe, $R::NEEDS_YOU, 'email'))->toBeTrue()
        ->and($R::chose($never, $R::WEEKLY_DIGEST, 'push'))->toBeFalse()   // new pushes only for those who chose them
        ->and($R::greeting($pushOnly))->toBe('Hi Ms T,')
        ->and($R::greeting($weekly))->toBe('Hi Maria,');
})->group('scenario:PU-10');

it('saves the parent\'s update choices from Family → Updates', function () {
    $guardian = puGuardian();
    puChild($guardian);

    Livewire::actingAs($guardian)->test(GuardianAccount::class)
        ->call('toggleChannel', 'push')
        ->set('frequency', GuardianProfile::DIGEST_NEEDS_ME)
        ->set('quietStart', '21:00')->set('quietEnd', '07:00')
        ->call('saveUpdates')
        ->assertHasNoErrors()
        ->assertSeeText('Updates saved.');

    $profile = $guardian->guardianProfile->fresh();
    expect($profile->digest_frequency)->toBe(GuardianProfile::DIGEST_NEEDS_ME)
        ->and($profile->wantsChannel('push'))->toBeTrue();
})->group('scenario:PU-10');

// ── PU-11 ────────────────────────────────────────────────────────────────

it('tells one pace story on Home and Progress once answered, and nothing about pace with the switch off', function () {
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00'));
    config(['pacing.tailored_cap' => true, 'pacing.sprints_enabled' => false]);
    $guardian = puGuardian();
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Pia Student', 'onboarding_completed_at' => now()]);
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => today()->subWeeks(6)->toDateString(), 'exam_date' => today()->addWeeks(12)->toDateString()]);
    for ($i = 1; $i <= 50; $i++) {
        $m = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => (int) ceil($i / 3), 'sequence_order' => $i]);
        if ($i <= 10) {
            $at = $i <= 7 ? today()->subWeeks(10) : today()->subDays(5);
            StudentProgress::create(['student_id' => $child->id, 'module_id' => $m->id, 'status' => 'mastered', 'mastered_at' => $at, 'confirmed_at' => $at]);
        }
    }
    app(PaceCalculator::class)->answerGap($child, StudentJourney::GAP_ACCEPT_PARTIAL, $guardian);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        ->assertSeeText('You chose to focus on what fits on 4 Jan.')
        ->assertDontSeeText('Choose a pace');
    Livewire::actingAs($guardian)->test(GuardianProgress::class)
        ->assertSeeText('You chose to focus on what fits on 4 Jan.')
        ->assertDontSeeText('Needs more than');

    config(['pacing.tailored_cap' => false]);
    app(PaceCalculator::class)->forget();
    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        ->assertDontSeeText('You chose to')
        ->assertDontSeeText('Choose a pace');
})->group('scenario:PU-11');

it('keeps the whole of Progress within its word budget, with a chart of practice each week', function () {
    $guardian = puGuardian();
    $child = puChild($guardian);
    WritingSubmission::factory()->create(['student_id' => $child->id, 'scored_at' => now(), 'content_score' => 6, 'language_score' => 7, 'grammar_score' => 8, 'organisation_score' => 6]);
    foreach ([0, 1, 9, 15] as $daysAgo) {
        StudentGuidedTime::create(['student_id' => $child->id, 'day' => today()->subDays($daysAgo)->toDateString(), 'active_seconds' => 1200]);
    }

    $html = $this->actingAs($guardian)->get(route('guardian.progress'))->assertOk()
        ->assertSee('data-testid="weeks-chart"', false)
        ->assertDontSeeText('Nothing right now')
        ->getContent();

    expect(puWords($html))->toBeLessThanOrEqual(180)
        ->and(substr_count($html, 'How we work this out'))->toBeLessThanOrEqual(2);
})->group('scenario:PU-07');

it('keeps what parents get today by default, and always emails what needs them', function () {
    $R = NotificationRouting::class;

    // M2: a new parent's default keeps the daily summary and the weekly digest.
    $default = puGuardian(['update_channels' => ['email'], 'digest_frequency' => GuardianProfile::DIGEST_DEFAULT]);
    expect(GuardianProfile::DIGEST_DEFAULT)->toBe(GuardianProfile::DIGEST_DAILY)
        ->and($R::wants($default, $R::DAILY_SUMMARY, 'email'))->toBeTrue()
        ->and($R::wants($default, $R::WEEKLY_DIGEST, 'email'))->toBeTrue();

    // M1: a needs-you message reaches email even for an app-only parent.
    $appOnly = puGuardian(['update_channels' => ['push'], 'digest_frequency' => GuardianProfile::DIGEST_NEEDS_ME]);
    expect($R::wants($appOnly, $R::NEEDS_YOU, 'email'))->toBeTrue()
        ->and((new PaceWarningNotification(puChild($appOnly), 5))->via($appOnly))->toContain('mail');
})->group('scenario:PU-10');

// ── Polish pass (2026-12-30) ─────────────────────────────────────────────

/** A child two weeks into a running plan who has done nothing yet. */
function puIdleChild(User $guardian, string $name = 'Lena Thomas', array $intake = []): User
{
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => $name, 'onboarding_completed_at' => now()->subWeeks(2), 'guardian_intake' => $intake + ['goals' => [], 'worries' => []]]);
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => Carbon::today()->subWeeks(2)->startOfWeek()->toDateString(), 'exam_date' => Carbon::today()->addWeeks(30)->toDateString()]);
    SyllabusModule::factory()->create(['subject' => 'ELA', 'pacing_week' => 9, 'topic' => 'Grammar: Adverbs', 'sequence_order' => 1]);

    return $child;
}

it('only says Maths shows first when a Maths topic is really shown', function () {
    $guardian = puGuardian();

    // A Maths goal, but this week is all English → a promise, not a claim.
    $child = puChild($guardian, 'Kemar Thomas', ['goals' => ['maths']]);
    WeeklyTarget::where('student_id', $child->id)->with('module')->get()
        ->filter(fn (WeeklyTarget $t) => $t->module->subject === 'Math')->each->delete();

    $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$child->id)
        ->assertDontSeeText('so Maths shows first here')
        ->assertSeeText("we'll lean into Maths next");

    // No topics shown at all (a child who hasn't signed in) → the promise too.
    $new = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Ana Thomas', 'guardian_intake' => ['goals' => ['maths'], 'worries' => []]]);
    $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$new->id)
        ->assertDontSeeText('so Maths shows first here')
        ->assertSeeText("we'll lean into Maths next");
})->group('scenario:PU-03');

it('never praises a child with nothing done this week — dot, hero and Smooth agree', function () {
    $guardian = puGuardian();
    $lena = puIdleChild($guardian);

    $html = $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$lena->id)->assertOk()
        ->assertSeeText('Lena is ready to start')
        ->assertSeeText('Ready to start')
        ->assertSeeText('One short session today gets Lena going.')
        ->assertDontSeeText('On course')
        ->assertDontSeeText('sailing well')
        ->assertDontSeeText('Lena is on track')
        ->assertSee('class="dot needs"', false)
        ->assertDontSee('class="dot good"', false)
        ->getContent();
    expect($html)->not->toContain('smooth-cheer.webp');

    // Practised before, but not in the last 7 days → "No practice this week".
    $topic = SyllabusModule::where('topic', 'Grammar: Adverbs')->value('id');   // a topic not yet due
    $question = PracticeQuestion::factory()->create(['module_id' => $topic])->id;
    PracticeAttempt::factory()->create(['student_id' => $lena->id, 'module_id' => $topic, 'practice_question_id' => $question, 'created_at' => now()->subDays(10)]);
    $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$lena->id)
        ->assertSeeText('No practice this week')
        ->assertSeeText('Lena had a quiet week')
        ->assertSeeText('A short session today gets Lena sailing again.')
        ->assertDontSeeText('On course');
    $this->get(route('guardian.progress'))->assertSeeText('Lena had a quiet week')->assertDontSeeText('Lena is on track');

    // Practised this week → praise is earned again.
    PracticeAttempt::factory()->create(['student_id' => $lena->id, 'module_id' => $topic, 'practice_question_id' => $question, 'created_at' => now()->subDay()]);
    $this->actingAs($guardian)->get(route('guardian.dashboard').'?studentId='.$lena->id)
        ->assertSeeText('On course')
        ->assertSeeText('Lena is on track');
})->group('scenario:PU-01');

it('writes a near-zero pace as encouragement and the pace needed, and keeps the weekly plan apart from the outlook', function () {
    expect(ChildProgressReport::outlookLine(['covered' => 0, 'left' => 86, 'needed' => 2.9]))
        ->toBe('Start practising to get on track — about 3 a week does it.')
        ->and(ChildProgressReport::outlookLine(['covered' => 3, 'left' => 86, 'needed' => 2.9]))->toStartWith('Start practising')
        ->and(ChildProgressReport::outlookLine(['covered' => 10, 'left' => 40, 'needed' => 4.0]))
        ->toBe('At this pace, about 10 of the 40 topics left fit before SEA.');

    // Lena: four weeks in, nothing mastered, 86 topics left — the Plan tab never says "About 0 of 86".
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00'));
    config(['pacing.tailored_cap' => true, 'pacing.sprints_enabled' => true]);
    $guardian = puGuardian();
    $lena = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Lena Student', 'onboarding_completed_at' => now()]);
    StudentJourney::create(['student_id' => $lena->id, 'journey_start' => today()->subWeeks(4)->toDateString(), 'exam_date' => today()->addWeeks(30)->toDateString()]);
    for ($i = 1; $i <= 86; $i++) {
        SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => (int) ceil($i / 3), 'sequence_order' => $i]);
    }
    app(PaceCalculator::class)->answerGap($lena, StudentJourney::GAP_ACCEPT_PARTIAL, $guardian);

    Livewire::actingAs($guardian)->test(GuardianProgress::class)
        ->assertSee('data-testid="plan-start"', false)
        ->assertSeeText('Start practising to get on track')
        ->assertDontSeeText('About 0 of')
        ->assertDontSeeText('about 0 of')
        ->assertSeeText('Before SEA')           // the outlook has its own heading…
        ->assertSeeText('topics set weekly')    // …and the weekly plan is its own tile
        ->assertDontSeeText('Plan: ');
})->group('scenario:PU-05');

it('charts answers per week when there are no guided minutes, naming the unit', function () {
    $guardian = puGuardian();
    $child = puChild($guardian);
    PracticeAttempt::factory()->count(5)->create(['student_id' => $child->id, 'created_at' => now()]);
    PracticeAttempt::factory()->count(3)->create(['student_id' => $child->id, 'created_at' => now()->subWeeks(2)]);

    $this->actingAs($guardian)->get(route('guardian.progress'))->assertOk()
        ->assertSee('data-testid="weeks-chart" data-unit="answers"', false)
        ->assertSeeText('Answers · 8 weeks')
        ->assertDontSeeText('Minutes · 8 weeks');

    StudentGuidedTime::create(['student_id' => $child->id, 'day' => today()->toDateString(), 'active_seconds' => 1500]);
    $this->get(route('guardian.progress'))
        ->assertSee('data-unit="minutes"', false)
        ->assertSeeText('Minutes · 8 weeks');
})->group('scenario:PU-05');

it('gives Progress the Voyage look: a hero with Smooth, sea bands and an icon chip per card', function () {
    $guardian = puGuardian();
    puChild($guardian);

    $html = $this->actingAs($guardian)->get(route('guardian.progress'))->assertOk()->getContent();

    expect(substr_count($html, 'class="p-band'))->toBeGreaterThanOrEqual(3)
        ->and(substr_count($html, 'class="p-ic'))->toBeGreaterThanOrEqual(6)
        ->and($html)->toContain('class="p-hero"')
        ->and($html)->toContain('images/voyage/companion/smooth');
})->group('scenario:PU-05');

it('captions the island ring on Family and hides a bare zero, and the ?edit= link focuses the SEA year', function () {
    $guardian = puGuardian();
    $child = puIdleChild($guardian);   // no island conquered yet

    $this->actingAs($guardian)->get(route('guardian.family'))->assertOk()
        ->assertDontSee('data-testid="isle-ring"', false);

    // An island conquered → the ring, with its caption.
    $island = puChild($guardian, 'Ana Thomas');
    $this->get(route('guardian.family'))->assertSee('data-testid="isle-ring"', false)->assertSeeText('Isle');

    Livewire::actingAs($guardian)->withQueryParams(['edit' => $child->id])->test(GuardianFamily::class)
        ->assertSet('focusSeaYear', true)
        ->assertSeeHtml('id="child-'.$child->id.'-target_sea_year"')
        ->assertSeeHtml('autofocus data-deep-focus')
        ->call('closeSheet')
        ->assertSet('focusSeaYear', false);

    Livewire::actingAs($guardian)->test(GuardianFamily::class)->call('edit', $child->id)
        ->assertSet('focusSeaYear', false)
        ->assertDontSeeHtml('autofocus data-deep-focus');
})->group('scenario:PU-04');
