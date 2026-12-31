<?php

use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WritingPrompt;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;

/**
 * Browser (Playwright) verification at phone size. The iOS and Android apps show these
 * exact pages, so nothing a child must tap or read may be covered, invisible or off-screen.
 */
beforeEach(function () {
    Carbon::setTestNow(Carbon::parse('2026-08-17 09:00')); // Monday — a writing day
});

function phoneStudent(): User
{
    $student = User::factory()->create([
        'role' => 'student',
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(),
        'tour_stage' => 'done',
        'seen_guides' => ['tour', 'voyage', 'island', 'practice', 'lesson', 'writing', 'orders'],
    ]);

    // Today's briefing already seen (as SmoothBriefing::dismiss() records it), so its
    // overlay is not sitting over the Voyage's buttons.
    Cache::forever("smooth-briefed:{$student->id}", Carbon::today()->toDateString());

    return $student;
}

function phoneModule(): SyllabusModule
{
    $module = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);

    foreach ([1, 1, 3, 3, 5, 5] as $difficulty) {
        PracticeQuestion::factory()->create([
            'module_id' => $module->id, 'difficulty' => $difficulty,
            'options' => ['Alpha', 'Bravo', 'Charlie', 'Delta'], 'correct_index' => 0,
        ]);
    }

    return $module;
}

function phonePrompt(): WritingPrompt
{
    return WritingPrompt::create([
        'week_start_date' => Carbon::now()->startOfWeek()->toDateString(),
        'title' => 'The Mystery Door', 'prompt' => 'Write about a door.', 'type' => 'narrative',
    ]);
}

/**
 * The matched elements that are in full view: not behind the progress rail, and reachable by a
 * finger. The rail lets taps through, so being tappable alone would not prove she can SEE them.
 *
 * @return array{total: int, clear: int}
 */
function clearOfRail(mixed $page, string $selector): array
{
    return $page->script(<<<JS
        () => {
            const els = [...document.querySelectorAll('{$selector}')];
            const clear = els.filter((el) => {
                el.scrollIntoView({ block: 'center' });
                const r = el.getBoundingClientRect();
                const rail = document.querySelector('.lr').getBoundingClientRect();
                const behind = r.left < rail.right && r.right > rail.left && r.top < rail.bottom && r.bottom > rail.top;
                const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
                return ! behind && top && (top === el || el.contains(top));
            });
            return { total: els.length, clear: clear.length };
        }
    JS);
}

it('LL-08: the progress rail never covers the quick-check answers on a phone', function (int $width, int $height) {
    $module = phoneModule();   // no prompt this week, so the writing gate stands down
    $this->actingAs(phoneStudent());

    $page = visit('/practice/'.$module->id.'/enter')->resize($width, $height);
    $page->click('Start the quick check →')
        ->assertSee('Alpha')
        ->assertNoJavascriptErrors();

    expect(clearOfRail($page, '.me-option'))->toBe(['total' => 4, 'clear' => 4]);

    $page->assertDontSee('Checking your answer'); // the loading line shows only while loading
})->with([
    'iPhone' => [390, 844],
    'small phone' => [320, 568],
    'phone on its side' => [844, 390],
]);

it('WR-02: what a child types in Writing is readable', function () {
    phonePrompt();
    $this->actingAs(phoneStudent());

    $page = visit('/writing')->resize(390, 844);

    $contrast = $page->script(<<<'JS'
        () => {
            const box = document.querySelector('#wl-body');
            // The colour really behind the text: the first ancestor that paints one.
            let paper = box;
            while (getComputedStyle(paper).backgroundColor === 'rgba(0, 0, 0, 0)') { paper = paper.parentElement; }
            const ink = getComputedStyle(box).color;
            const behind = getComputedStyle(paper).backgroundColor;
            const lum = (c) => {
                const [r, g, b] = c.match(/\d+(\.\d+)?/g).map(Number).map((v) => v / 255)
                    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
                return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const [a, b] = [lum(ink), lum(behind)].sort((x, y) => y - x);
            return (a + 0.05) / (b + 0.05);
        }
    JS);

    expect($contrast)->toBeGreaterThan(7);
});

it('SH-05: the writing duty in the Captain\'s Orders leads to the prompt, and a draft survives the app being closed', function () {
    phonePrompt();
    phoneModule();
    $this->actingAs(phoneStudent());

    // Writing is a daily duty in the Captain's Brief, not a gate (CO-05, 2026-12-08).
    $page = visit('/voyage')->resize(390, 844);
    $page->click('.co-duty-do[href$="/writing"]')
        ->assertPathIs('/writing')
        ->assertSee('The Mystery Door')
        ->wait(1)   // let the page wake up, as she would
        ->type('#wl-body', 'The little door creaked open.')
        ->wait(0.5)
        ->refresh()
        ->wait(1)
        ->assertValue('#wl-body', 'The little door creaked open.')
        ->assertNoJavascriptErrors();
});

it('fits the smallest phones without sideways scrolling', function (string $role, array $paths) {
    $module = phoneModule();
    phonePrompt();
    $student = phoneStudent();
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student->forceFill(['parent_id' => $guardian->id])->save();
    StudentJourney::create(['student_id' => $student->id, 'journey_start' => now()->toDateString(), 'exam_date' => '2027-04-01']);
    $this->actingAs($role === 'student' ? $student : $guardian);

    foreach ($paths as $path) {
        $page = visit(str_replace('{module}', (string) $module->id, $path))->resize(320, 568);
        expect($page->script('() => document.documentElement.scrollWidth'))->toBeLessThanOrEqual(320, $path);
    }
})->with([
    'child' => ['student', ['/voyage', '/writing', '/syllabus', '/practice/{module}/lesson']],
    'parent' => ['guardian', ['/guardian/dashboard', '/guardian/progress', '/guardian/class', '/family', '/account', '/guardian/children']],
]);

it('puts progress, not set-up cards, first on the parent dashboard', function () {
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = phoneStudent();
    $student->forceFill(['parent_id' => $guardian->id])->save();
    StudentJourney::create(['student_id' => $student->id, 'journey_start' => now()->toDateString(), 'exam_date' => '2027-04-01']);
    // She has signed in, so handing over her login is no longer the next step.
    StudentStreak::create(['student_id' => $student->id, 'type' => 'login', 'count' => 1, 'last_activity_date' => now()->toDateString()]);
    $this->actingAs($guardian);

    $page = visit('/guardian/dashboard')->resize(390, 844);

    // Home redesign: the hero (islands-conquered ring + status) leads, above the fold and
    // ahead of any set-up block ("Needs you" / "Getting started").
    expect($page->script(<<<'JS'
        () => {
            const hero = document.querySelector('.h-hero');
            const setup = document.querySelector('[data-testid="needs-you"], .h-steps');
            if (! hero || ! hero.querySelector('.h-ring')) return false;
            const top = hero.getBoundingClientRect().top;
            return top < innerHeight && (! setup || top < setup.getBoundingClientRect().top);
        }
    JS))->toBeTrue();
});

it('CO-16: the Voyage never scrolls sideways on a phone, so the orders buttons and the rolled-up tab stay on screen', function () {
    foreach (range(1, 26) as $n) {
        SyllabusModule::factory()->create(['sequence_order' => $n, 'topic' => "Strand: Topic {$n}"]);
    }
    $this->actingAs(phoneStudent());

    $page = visit('/voyage')->resize(390, 844);
    expect($page->script('() => document.documentElement.scrollWidth <= window.innerWidth'))->toBeTrue()
        ->and($page->script('() => [...document.querySelectorAll(".co-duty-do")].every(b => b.getBoundingClientRect().right <= window.innerWidth)'))->toBeTrue();

    $page->click('.co-edge-toggle')->wait(0.5);
    expect($page->script('() => document.querySelector(".co-rail").getBoundingClientRect().bottom <= window.innerHeight'))->toBeTrue();
})->group('scenario:CO-16');
