<?php

namespace App\Http\Controllers\Classes;

use App\Http\Controllers\Controller;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * CL-02/04 — the child's Join class button. Inside the join window it records attendance
 * and opens the class meeting; at any other time (or for a child with no class) it goes
 * back home saying when the next class is. The meeting link is never handed to a child
 * outside their own class's window.
 */
class ClassJoinController extends Controller
{
    public function __invoke(Request $request, ClassTimetable $timetable, LiveClassroom $classroom): RedirectResponse
    {
        $student = $request->user();
        $group = $timetable->groupFor($student);

        // CL-17: a paused family's child cannot open the class meeting.
        if ($student->isPaused()) {
            return redirect()->route('student.voyage')->with('status', 'Your account is paused — your parent can resume it any time.');
        }

        if ($group === null) {
            return redirect()->route('student.voyage')->with('status', 'You are not in a live class yet — your parent can ask us to add you.');
        }

        $session = $timetable->joinableSession($group);

        if ($session === null) {
            $next = $timetable->localDayAndTime($timetable->nextOccurrence($group)['starts_at']);

            return redirect()->route('student.voyage')->with('status', "Your next class is {$next}.");
        }

        $url = $timetable->meetingUrl($group);

        if ($url === null) {
            return redirect()->route('student.voyage')->with('status', 'Your teacher is opening the class — try again in a minute.');
        }

        $classroom->join($student, $session);

        return redirect()->away($url);
    }
}
