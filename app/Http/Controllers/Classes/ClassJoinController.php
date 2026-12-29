<?php

namespace App\Http\Controllers\Classes;

use App\Http\Controllers\Controller;
use App\Services\Classes\ClassDoor;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * CL-02/04 — the child's Join class button. Inside the join window it records attendance
 * and opens the class: on the in-app class page when the class can run there (ZM-01), or in
 * the Zoom app otherwise — and always in the Zoom app for "Open in Zoom" (?via=zoom, ZM-05).
 * At any other time (or for a child with no class) it goes back home saying when the next
 * class is. The meeting link is never handed to a child outside their own class's window.
 */
class ClassJoinController extends Controller
{
    public function __invoke(Request $request, ClassDoor $door, ClassTimetable $timetable, LiveClassroom $classroom): RedirectResponse
    {
        $student = $request->user();
        ['group' => $group, 'session' => $session, 'refusal' => $refusal] = $door->open($student);

        if ($refusal !== null) {
            return redirect()->route('student.voyage')->with('status', $refusal);
        }

        $classroom->join($student, $session);

        if ($request->query('via') !== 'zoom' && $door->inAppReady($group)) {
            return redirect()->route('class.room');
        }

        return redirect()->away((string) $timetable->meetingUrl($group));
    }
}
