<?php

namespace App\Http\Controllers\Classes;

use App\Http\Controllers\Controller;
use App\Models\HomeworkAssignment;
use App\Models\HomeworkPage;
use App\Services\Classes\ClassTimetable;
use App\Services\Homework\HomeworkService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * HW-04/05 — homework files from the private disk. A child's pages open only for that
 * child, their guardian and the teacher; a worksheet opens for the class it was set for.
 */
class HomeworkFileController extends Controller
{
    public function page(Request $request, HomeworkPage $page, HomeworkService $homework): StreamedResponse
    {
        abort_unless($homework->canView($request->user(), $page->submission), 403);
        abort_unless(Storage::disk('local')->exists($page->path), 404);

        return Storage::disk('local')->response($page->path, null, ['Content-Type' => $page->mime, 'Cache-Control' => 'private, max-age=600']);
    }

    public function worksheet(Request $request, HomeworkAssignment $assignment, ClassTimetable $timetable): StreamedResponse
    {
        $user = $request->user();
        $allowed = $user->role === 'admin'
            || ($user->role === 'student' && $timetable->groupFor($user) === $assignment->class_group)
            || ($user->isGuardian() && $user->students()->get()->contains(fn ($child) => $timetable->groupFor($child) === $assignment->class_group));

        abort_unless($allowed && $assignment->worksheet_path !== null, 403);
        abort_unless(Storage::disk('local')->exists($assignment->worksheet_path), 404);

        return Storage::disk('local')->download($assignment->worksheet_path, str($assignment->title)->slug().'.'.pathinfo($assignment->worksheet_path, PATHINFO_EXTENSION));
    }
}
