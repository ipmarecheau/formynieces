<?php

namespace App\Console\Commands;

use App\Models\StudentJourney;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Pacing\CapResolver;
use App\Services\Pacing\PaceCalculator;
use App\Support\PacingConfig;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * AP-02 — read-only: every student's weekly cap today (tailored-cap switch off) next to the cap the
 * pace-tailored plan would set (switch on), so Isaac can see the effect on prod before enabling it.
 * Writes nothing.
 */
#[Signature('pacing:cap-report {--changed : Only list students whose cap would change}')]
#[Description('Read-only: compare each student\'s weekly cap with the pace-tailored cap switch off vs on.')]
class PacingCapReport extends Command
{
    public function handle(CapResolver $caps, PaceCalculator $pace, ClassTimetable $timetable, PacingConfig $settings): int
    {
        $rows = [];
        $changed = 0;

        $students = User::whereIn('id', StudentJourney::query()->pluck('student_id'))
            ->where('role', 'student')
            ->orderBy('name')
            ->cursor();

        foreach ($students as $student) {
            $old = $caps->resolveAs($student, false);
            $new = $caps->resolveAs($student, true);
            $reading = $pace->calculate($student);

            if ($old !== $new) {
                $changed++;
            } elseif ($this->option('changed')) {
                continue;
            }

            $rows[] = [
                $student->id,
                $student->name,
                $timetable->groupFor($student) ?? '—',
                $reading['mode'] ?? '—',
                $old,
                $new,
                $new === $old ? '=' : sprintf('%+d', $new - $old),
                ($reading === null || $reading['exam_passed']) ? '—' : $reading['needed_pace'],
                ($reading === null || $reading['exam_passed']) ? '—' : $reading['actual_pace'],
                ($reading['gap'] ?? false) ? 'yes' : '',
            ];
        }

        $this->table(['ID', 'Student', 'Class', 'Plan', 'Cap now (off)', 'Cap if on', 'Change', 'Needed/wk', 'Actual/wk', 'Gap flag'], $rows);
        $this->info(sprintf('%d student(s) listed, %d would change. Tailored cap is currently %s.', count($rows), $changed, $settings->bool('tailored_cap') ? 'ON' : 'OFF'));

        return self::SUCCESS;
    }
}
