<?php

use App\Filament\Pages\LiveClass;
use App\Livewire\ClassBar;
use App\Models\ClassAttendance;
use App\Models\ClassMessage;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use App\Services\Classes\LiveQuiz;
use App\Services\Push\PushSender;
use Illuminate\Support\Carbon;
use Livewire\Livewire;
use Tests\Support\RecordingPushSender;

/**
 * ZM-01..11 — class inside the app: the Zoom meeting embedded on a SmoothSeas class page
 * (Meeting SDK, component view) beside the live quiz, nudges and sent practice.
 *
 * Monday 14 Dec 2026. The Standards 3 & 4 class runs 5:15–6:15 pm T&T time (21:15–22:15 UTC).
 */
const ZM_SDK_KEY = 'zmTestClientId123';
const ZM_SDK_SECRET = 'zmTestClientSecretThirtyTwoChars';
const ZM_MEETING = '84512345678';
const ZM_PASSCODE = 'ship42';

beforeEach(function () {
    app()->instance(PushSender::class, new RecordingPushSender);
    config(['services.zoom.sdk_client_id' => ZM_SDK_KEY, 'services.zoom.sdk_client_secret' => ZM_SDK_SECRET]);
});

function zmAt(string $utc): void
{
    Carbon::setTestNow(Carbon::parse($utc, 'UTC')->setTimezone(config('app.timezone')));
}

function zmChild(int $seaYear = 2028, string $name = 'Mia Mohammed'): User
{
    $guardian = User::factory()->create(['role' => 'guardian']);

    return User::factory()->create([
        'role' => 'student',
        'name' => $name,
        'parent_id' => $guardian->id,
        'target_sea_year' => $seaYear,
        'onboarding_completed_at' => now(),
    ]);
}

function zmMeeting(): void
{
    $timetable = app(ClassTimetable::class);
    $timetable->setMeetingUrl('foundation', 'https://us05web.zoom.us/j/'.ZM_MEETING.'?pwd=EnCrYpTeD');
    $timetable->setMeetingPasscode('foundation', ZM_PASSCODE);
    $timetable->setMeetingUrl('accelerated', 'https://zoom.us/j/99988877766');
    $timetable->setMeetingPasscode('accelerated', 'other1');
}

/** @return array<string, mixed> the verified JWT payload */
function zmDecodeSignature(string $jwt): array
{
    [$header, $payload, $signature] = explode('.', $jwt);
    $expected = rtrim(strtr(base64_encode(hash_hmac('sha256', "{$header}.{$payload}", ZM_SDK_SECRET, true)), '+/', '-_'), '=');

    expect(hash_equals($expected, $signature))->toBeTrue('signature must verify with the SDK secret')
        ->and(json_decode(base64_decode(strtr($header, '-_', '+/')), true))->toBe(['alg' => 'HS256', 'typ' => 'JWT']);

    return json_decode(base64_decode(strtr($payload, '-_', '+/')), true);
}

/** Pull one data-zoom-* attribute out of the class page. */
function zmAttr(string $html, string $name): ?string
{
    return preg_match('/data-zoom-'.$name.'="([^"]*)"/', $html, $m) ? html_entity_decode($m[1]) : null;
}

/* ───────────── ZM-01 ───────────── */

it('opens the class inside the app when Join class is tapped in the window, and records attendance', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:10:00'); // 5:10 pm — join window open

    $this->actingAs($mia)->get(route('class.join'))->assertRedirect(route('class.room'));

    expect(ClassAttendance::where('student_id', $mia->id)->exists())->toBeTrue();

    $html = $this->actingAs($mia)->get(route('class.room'))->assertOk()->assertSee('Standards 3 & 4')->getContent();

    expect(zmAttr($html, 'meeting'))->toBe(ZM_MEETING)
        ->and(zmAttr($html, 'passcode'))->toBe(ZM_PASSCODE)
        ->and(zmAttr($html, 'name'))->toBe('Mia')
        ->and(zmAttr($html, 'sdk-key'))->toBe(ZM_SDK_KEY)
        ->and(zmAttr($html, 'start-muted'))->toBe('1');
})->group('scenario:ZM-01');

it('records attendance once even if the class page is opened again', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');

    $this->actingAs($mia)->get(route('class.room'))->assertOk();
    $this->actingAs($mia)->get(route('class.room'))->assertOk();

    expect(ClassAttendance::where('student_id', $mia->id)->count())->toBe(1);
})->group('scenario:ZM-01');

/* ───────────── ZM-02 ───────────── */

it('gives the class page a Leave class button that returns her to the voyage map', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');

    $html = $this->actingAs($mia)->get(route('class.room'))->assertOk()->assertSee('Leave class')->getContent();

    expect(zmAttr($html, 'leave-url'))->toBe(route('student.voyage'));
})->group('scenario:ZM-02');

/* ───────────── ZM-03 ───────────── */

it('signs an attendee-only join pass on the server that lasts until the class ends', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:10:00');

    $html = $this->actingAs($mia)->get(route('class.room'))->assertOk()->getContent();
    $payload = zmDecodeSignature((string) zmAttr($html, 'signature'));
    $classEnds = Carbon::parse('2026-12-14 22:15:00', 'UTC')->timestamp;

    expect($payload['role'])->toBe(0)
        ->and($payload['mn'])->toBe(ZM_MEETING)
        ->and($payload['sdkKey'])->toBe(ZM_SDK_KEY)
        ->and($payload['appKey'])->toBe(ZM_SDK_KEY)
        ->and($payload['exp'])->toBeGreaterThanOrEqual($classEnds)
        ->and($payload['exp'])->toBeLessThanOrEqual(now()->addHours(48)->timestamp)
        ->and($payload['tokenExp'])->toBe($payload['exp'])
        ->and($payload['iat'])->toBeLessThanOrEqual(now()->timestamp);

    expect($html)->not->toContain(ZM_SDK_SECRET);
})->group('scenario:ZM-03');

it('keeps the pass valid for at least the SDK minimum of 30 minutes, even near the end of class', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 22:10:00'); // 5 minutes before the end

    $html = $this->actingAs($mia)->get(route('class.room'))->assertOk()->getContent();
    $payload = zmDecodeSignature((string) zmAttr($html, 'signature'));

    expect($payload['exp'] - $payload['iat'])->toBeGreaterThanOrEqual(1800);
})->group('scenario:ZM-03');

/* ───────────── ZM-04 ───────────── */

it('sends anyone outside the class home with no meeting number, passcode or join pass in the page', function () {
    zmMeeting();
    $mia = zmChild();
    $paused = zmChild(2028, 'Pia Paused');
    $paused->update(['paused_at' => now()]);
    $std5 = zmChild(2027, 'Sam Five');
    $guardian = User::factory()->create(['role' => 'guardian']);

    zmAt('2026-12-14 19:00:00'); // 3 pm — not open yet
    $this->actingAs($mia)->get(route('class.room'))
        ->assertRedirect(route('student.voyage'))
        ->assertSessionHas('status', 'Your next class is Today 5:15 pm.');

    zmAt('2026-12-14 21:20:00'); // foundation running, accelerated not open
    $this->actingAs($paused)->get(route('class.room'))
        ->assertRedirect(route('student.voyage'))
        ->assertSessionHas('status', 'Your account is paused — your parent can resume it any time.');
    $this->actingAs($std5)->get(route('class.room'))
        ->assertRedirect(route('student.voyage'))
        ->assertSessionHas('status', 'Your next class is Today 6:30 pm.');
    $this->actingAs($guardian)->get(route('class.room'))->assertStatus(403);

    foreach ([$mia, $std5] as $child) {
        $this->actingAs($child)->get(route('student.voyage'))->assertOk()
            ->assertDontSee(ZM_MEETING, false)
            ->assertDontSee(ZM_PASSCODE, false)
            ->assertDontSee('data-zoom-signature', false);
    }
})->group('scenario:ZM-04');

/* ───────────── ZM-05 ───────────── */

it('offers an Open in Zoom button on the class page that opens her class meeting and still records attendance', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');

    $this->actingAs($mia)->get(route('class.room'))->assertOk()
        ->assertSee('Open in Zoom')
        ->assertSee(route('class.join', ['via' => 'zoom']), false);

    ClassAttendance::query()->delete();

    $this->actingAs($mia)->get(route('class.join', ['via' => 'zoom']))
        ->assertRedirect('https://us05web.zoom.us/j/'.ZM_MEETING.'?pwd=EnCrYpTeD');

    expect(ClassAttendance::where('student_id', $mia->id)->exists())->toBeTrue();
})->group('scenario:ZM-05');

it('opens the Zoom app as before when the in-app meeting cannot be set up', function () {
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');
    $timetable = app(ClassTimetable::class);

    // A link with no readable meeting number (an old personal link) → the Zoom app.
    $timetable->setMeetingUrl('foundation', 'https://zoom.us/my/teacher');
    $this->actingAs($mia)->get(route('class.join'))->assertRedirect('https://zoom.us/my/teacher');
    $this->actingAs($mia)->get(route('class.room'))->assertRedirect(route('class.join', ['via' => 'zoom']));

    // A real meeting but no passcode set yet → the Zoom app.
    $timetable->setMeetingUrl('foundation', 'https://zoom.us/j/'.ZM_MEETING);
    $this->actingAs($mia)->get(route('class.join'))->assertRedirect('https://zoom.us/j/'.ZM_MEETING);

    // SDK keys missing on this server → the Zoom app.
    $timetable->setMeetingPasscode('foundation', ZM_PASSCODE);
    config(['services.zoom.sdk_client_id' => null]);
    $this->actingAs($mia)->get(route('class.join'))->assertRedirect('https://zoom.us/j/'.ZM_MEETING);
})->group('scenario:ZM-05');

/* ───────────── ZM-07 ───────────── */

it('saves a Zoom meeting link with its passcode and reads the meeting number from it', function () {
    $this->actingAs(User::factory()->create(['role' => 'admin']));

    Livewire::test(LiveClass::class)
        ->set('group', 'foundation') // mount() opens on whichever class runs next, which depends on the clock
        ->set('meetingUrl', 'https://us05web.zoom.us/j/'.ZM_MEETING.'?pwd=EnCrYpTeD')
        ->set('meetingPasscode', ZM_PASSCODE)
        ->call('saveMeetingUrl')
        ->assertHasNoErrors();

    $timetable = app(ClassTimetable::class);

    expect($timetable->meetingNumber('foundation'))->toBe(ZM_MEETING)
        ->and($timetable->meetingPasscode('foundation'))->toBe(ZM_PASSCODE);
})->group('scenario:ZM-07');

it('rejects a link that is not a Zoom meeting with a clear message', function (string $link) {
    $this->actingAs(User::factory()->create(['role' => 'admin']));

    Livewire::test(LiveClass::class)
        ->set('meetingUrl', $link)
        ->set('meetingPasscode', ZM_PASSCODE)
        ->call('saveMeetingUrl')
        ->assertHasErrors(['meetingUrl']);

    expect(app(ClassTimetable::class)->meetingUrl('foundation'))->not->toBe($link);
})->with([
    'not Zoom' => 'https://meet.google.com/abc-defg-hij',
    'a Zoom page, not a meeting' => 'https://zoom.us/pricing',
    'a look-alike host' => 'https://zoom.us.evil.example/j/'.ZM_MEETING,
    'a personal link name' => 'https://zoom.us/my/teacher',
])->group('scenario:ZM-07');

/* ───────────── ZM-08 / ZM-09 ───────────── */

it('puts the class video and the activity panel on one page, with Class and Activity tabs for phones', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');

    $this->actingAs($mia)->get(route('class.room'))->assertOk()
        ->assertSeeHtml('id="zoom-root"')
        ->assertSeeHtml('data-class-panel="activity"')
        ->assertSeeHtml('data-class-tab="class"')
        ->assertSeeHtml('data-class-tab="activity"')
        ->assertSeeLivewire(ClassBar::class);
})->group('scenario:ZM-08', 'scenario:ZM-09');

it('shows a live question in the class page activity panel, and she can answer it without leaving', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    app(LiveClassroom::class)->join($mia, $session);
    $question = app(LiveQuiz::class)->launchQuick($session, 'What is 3 × 4?', ['7', '12', '34'], 1);

    Livewire::actingAs($mia)->test(ClassBar::class, ['placement' => 'room'])
        ->assertSee('What is 3 × 4?')
        ->assertSeeHtml('data-activity="q-'.$question->id.'"')
        ->call('answer', $question->id, 1)
        ->assertNoRedirect()
        ->assertSee('Answer in!');
})->group('scenario:ZM-08');

/* ───────────── ZM-10 ───────────── */

it('marks each new activity in the panel so the phone layout can badge it and switch to it', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    $classroom = app(LiveClassroom::class);
    $classroom->join($mia, $session);
    $nudge = $classroom->nudge($session, $mia, 'Look at the tens column again');

    Livewire::actingAs($mia)->test(ClassBar::class, ['placement' => 'room'])
        ->assertSeeHtml('data-activity="n-'.$nudge->id.'"');

    $this->actingAs($mia)->get(route('class.room'))->assertOk()
        ->assertSeeHtml('data-class-badge');
})->group('scenario:ZM-10');

/* ───────────── ZM-11 ───────────── */

it('opens practice the teacher sends inside the activity panel instead of leaving the class page', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    $module = SyllabusModule::factory()->create(['topic' => 'Fractions: Equivalent']);
    $classroom = app(LiveClassroom::class);
    $classroom->join($mia, $session);
    $classroom->sendPractice($session, ['module_id' => $module->id, 'student_ids' => [$mia->id]]);

    Livewire::actingAs($mia)->test(ClassBar::class, ['placement' => 'room'])
        ->call('listen')
        ->assertNoRedirect()
        ->assertSeeHtml('src="'.route('practice.enter', ['module' => $module->id]).'"');

    expect(ClassMessage::where('student_id', $mia->id)->value('seen_at'))->not->toBeNull();
})->group('scenario:ZM-11');

it('still opens sent practice full-screen when she is not on the class page', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    $module = SyllabusModule::factory()->create(['topic' => 'Fractions: Equivalent']);
    $classroom = app(LiveClassroom::class);
    $classroom->join($mia, $session);
    $classroom->sendPractice($session, ['module_id' => $module->id, 'student_ids' => [$mia->id]]);

    Livewire::actingAs($mia)->test(ClassBar::class, ['placement' => 'live'])
        ->call('listen')
        ->assertRedirect(route('practice.enter', ['module' => $module->id]));
})->group('scenario:ZM-11');

it('hides the inline class bar on practice pages shown inside the class page, so nothing doubles up', function () {
    zmMeeting();
    $mia = zmChild();
    zmAt('2026-12-14 21:20:00');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    app(LiveClassroom::class)->join($mia, $session);
    app(LiveQuiz::class)->launchQuick($session, 'What is 3 × 4?', ['7', '12', '34'], 1);

    $this->actingAs($mia)->get(route('student.crew'))->assertOk()->assertSee('What is 3 × 4?');
    $this->actingAs($mia)->withHeader('Sec-Fetch-Dest', 'iframe')->get(route('student.crew'))->assertOk()
        ->assertDontSee('What is 3 × 4?');
})->group('scenario:ZM-11');
