<?php

// tests/Browser/AdminPortalBrowserTest.php — TD-03/08: Today and the Gradebook fit a 390px phone.

use App\Models\OnboardingCall;
use App\Models\StudentJourney;
use App\Models\User;
use Illuminate\Support\Carbon;

function tdBrowserClass(): void
{
    foreach (['Ava Ali', 'Ben Bay', 'Cora Cruz'] as $name) {
        $child = User::factory()->create(['role' => 'student', 'name' => $name, 'class_group' => 'foundation']);
        StudentJourney::create([
            'student_id' => $child->id,
            'journey_start' => Carbon::today()->subWeeks(6)->toDateString(),
            'exam_date' => Carbon::today()->addWeeks(30)->toDateString(),
        ]);
    }
}

/** No sideways scroll, and the measured elements' left edges. */
function tdMeasure($page, string $selector): array
{
    return $page->script(<<<JS
        (() => ({
            wide: document.documentElement.scrollWidth,
            lefts: [...document.querySelectorAll('{$selector}')].map(el => Math.round(el.getBoundingClientRect().left)),
        }))()
    JS);
}

it('fits the Today dashboard on a 390px phone', function () {
    tdBrowserClass();
    $this->actingAs(User::factory()->create(['role' => 'admin', 'name' => 'Isaac Admin']));

    $page = visit('/admin')->resize(390, 844);
    $page->assertNoJavascriptErrors()
        ->assertSee('Needs you')
        ->assertSee('Isaac');

    $m = tdMeasure($page, '.ss-tile');
    expect($m['wide'])->toBeLessThanOrEqual(390)
        ->and($m['lefts'])->toHaveCount(4);
})->group('scenario:TD-03');

it('stacks the Gradebook student cards in one column on a 390px phone', function () {
    tdBrowserClass();
    $this->actingAs(User::factory()->create(['role' => 'admin']));

    $page = visit('/admin/gradebook')->resize(390, 844);
    $page->assertNoJavascriptErrors()->assertSee('Ava Ali');

    $m = tdMeasure($page, '.ss-student');
    expect($m['wide'])->toBeLessThanOrEqual(390)
        ->and($m['lefts'])->toHaveCount(3)
        ->and(count(array_unique($m['lefts'])))->toBe(1);

    // The plan menu opens in place, no hover needed.
    $page->click('.ss-student:first-child details.ss-menu:first-of-type > summary')->assertSee('+ 15 min');

    // The parent note stays tucked behind "Add note" until asked for.
    $page->click('.ss-student:first-child details.ss-menu:last-of-type > summary')
        ->assertVisible('.ss-student:first-child textarea');
})->group('scenario:TD-08');

/** How far a page's table scrolls sideways inside its card (0 = it fits). */
function tdTableOverflow($page): int
{
    return (int) $page->script(<<<'JS'
        (() => { const el = document.querySelector('.fi-ta-content-ctn'); return el ? el.scrollWidth - el.clientWidth : -1; })()
    JS);
}

it('fits Student plans and Onboarding calls on a 1280px laptop without sideways scroll', function () {
    tdBrowserClass();
    OnboardingCall::create([
        'parent_name' => 'Maria Josephine Long-Name', 'email' => 'maria.josephine.longname@example.com', 'phone' => '868-555-0101',
        'child_standard' => 'Standard 4', 'call_date' => now()->addDay()->toDateString(), 'call_time' => '17:30',
        'status' => 'booked', 'notes' => 'Wants to know about the accelerated class and the sprint plans.',
    ]);
    $this->actingAs(User::factory()->create(['role' => 'admin']));

    $plans = visit('/admin/student-plans')->resize(1280, 800);
    $plans->assertNoJavascriptErrors()->assertSee('Ava Ali');
    expect(tdTableOverflow($plans))->toBe(0);

    $calls = visit('/admin/onboarding-calls')->resize(1280, 800);
    $calls->assertNoJavascriptErrors()->assertSee('Booked');
    expect(tdTableOverflow($calls))->toBe(0);
})->group('scenario:TD-16');

it('shows Users and Weekly targets as compact cards on a 390px phone', function () {
    tdBrowserClass();
    $this->actingAs(User::factory()->create(['role' => 'admin']));

    $users = visit('/admin/users')->resize(390, 844);
    $users->assertNoJavascriptErrors()->assertSee('Ava Ali');
    $m = $users->script(<<<'JS'
        (() => ({
            wide: document.documentElement.scrollWidth,
            labels: [...document.querySelectorAll('.ss-chip-cards .fi-ta-cell-label')].filter(el => el.offsetParent !== null).length,
        }))()
    JS);
    expect($m['wide'])->toBeLessThanOrEqual(390)->and($m['labels'])->toBe(0);
})->group('scenario:TD-17');
