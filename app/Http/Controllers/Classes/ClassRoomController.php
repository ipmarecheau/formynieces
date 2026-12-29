<?php

namespace App\Http\Controllers\Classes;

use App\Http\Controllers\Controller;
use App\Services\Classes\ClassDoor;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use App\Services\Classes\ZoomMeetingSdk;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\View\View;

/**
 * ZM-01..05, ZM-08..10 — the class inside the app: the Zoom meeting (Meeting SDK, component
 * view) beside the activity panel (live question, nudge, sent practice). It is only served
 * to a child of the class, inside the join window (ClassDoor); anyone else is sent home with
 * no meeting details in the page. When the class can't run in the app it opens the Zoom app.
 */
class ClassRoomController extends Controller
{
    public function __invoke(Request $request, ClassDoor $door, ClassTimetable $timetable, LiveClassroom $classroom, ZoomMeetingSdk $sdk): View|RedirectResponse
    {
        $student = $request->user();
        ['group' => $group, 'session' => $session, 'refusal' => $refusal] = $door->open($student);

        if ($refusal !== null) {
            return redirect()->route('student.voyage')->with('status', $refusal);
        }

        if (! $door->inAppReady($group)) {
            return redirect()->route('class.join', ['via' => 'zoom']);
        }

        $classroom->join($student, $session);
        $meetingNumber = (string) $timetable->meetingNumber($group);

        return view('student.class-room', [
            'className' => $timetable->name($group),
            'endsAt' => $timetable->localTime($session->ends_at),
            'zoom' => [
                'sdk-key' => $sdk->clientId(),
                'signature' => $sdk->signature($meetingNumber, $session->ends_at),
                'meeting' => $meetingNumber,
                'passcode' => (string) $timetable->meetingPasscode($group),
                // ZM-01: first name only — classmates see "Mia", never a surname.
                'name' => Str::of((string) $student->name)->trim()->before(' ')->limit(30, '')->toString(),
                'start-muted' => '1',
                'leave-url' => route('student.voyage'),
            ],
        ]);
    }
}
