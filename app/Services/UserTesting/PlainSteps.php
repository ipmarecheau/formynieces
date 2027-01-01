<?php

namespace App\Services\UserTesting;

/**
 * Optional plain-English wording for a scenario, written by hand for non-technical testers. It
 * replaces the Gherkin steps in the test-drive ONLY while the scenario's spec is unchanged: each
 * entry records the spec_hash it was written for, and the moment the .feature block changes the
 * tool falls back to the (current) Gherkin and `user-testing:drift` lists the wording to refresh.
 * So hand-written text can never silently describe an old version of a feature.
 */
class PlainSteps
{
    /**
     * @return array<string, array{written_for: string, title: string, goal: string, steps: array<int, string>, expect: string, note?: string}>
     */
    public static function all(): array
    {
        return
 [
     'HC-01' => [
         'written_for' => 'c1f23302bcc9',
         'title' => 'Help is always one tap away',
         'goal' => 'Check that the help button is easy to find and reach, without losing what you were doing.',
         'steps' => [
             0 => 'You are signed in as a parent on the dashboard.',
             1 => 'Look for a small help button (usually floating near a bottom corner).',
             2 => 'Tap it to open the help panel.',
             3 => 'Close it again — notice the page is exactly as you left it.',
         ],
         'expect' => 'The help button was easy to find and reach with your thumb, and opening it did not disturb the page.',
     ],
     'HC-02' => [
         'written_for' => 'c75d2de32272',
         'title' => 'Typing a problem and sending it',
         'goal' => 'Check that a parent can describe a problem in writing and send it to the team.',
         'steps' => [
             0 => 'Open the help panel from the help button.',
             1 => 'Choose what kind of thing it is (for example: a problem, a question).',
             2 => 'Type a short message, e.g. "The lesson would not load for me."',
             3 => 'Tap send.',
         ],
         'expect' => 'You saw a thank-you message telling you the team will look into it.',
     ],
     'HC-03' => [
         'written_for' => '6a1cdb73e6ea',
         'title' => 'A child can speak the problem instead of typing',
         'goal' => 'Check that a child who finds typing hard can record a voice note instead.',
         'steps' => [
             0 => 'You are signed in as a child on the voyage map.',
             1 => 'Open the help panel and choose to record a voice note (look for a microphone).',
             2 => 'Allow microphone access if the device asks.',
             3 => 'Say a few words, stop the recording, and send it.',
         ],
         'expect' => 'The voice note recorded and sent, and you saw a thank-you message.',
     ],
     'HC-04' => [
         'written_for' => 'b47f94695966',
         'title' => 'An empty message is gently refused',
         'goal' => 'Check that sending nothing at all is caught, rather than creating a blank report.',
         'steps' => [
             0 => 'Open the help panel.',
             1 => 'Do not type anything and do not record anything.',
             2 => 'Try to tap send.',
         ],
         'expect' => 'It asked you to add a message or voice note first, and nothing was sent.',
     ],
     'HC-05' => [
         'written_for' => 'c24b34315db9',
         'title' => 'A visitor who is not signed in can still ask for help',
         'goal' => 'Check that help works even before signing in.',
         'steps' => [
             0 => 'This is the public home page — you are NOT signed in.',
             1 => 'Open the help panel from the help button.',
             2 => 'Type a short message and send it.',
         ],
         'expect' => 'You could send the message as a visitor and saw a thank-you.',
     ],
     'GD-01' => [
         'written_for' => 'e47183f0fe2b',
         'title' => 'The four Sunday questions',
         'goal' => 'Check the dashboard answers the questions a parent actually has at a glance.',
         'steps' => [
             0 => 'You are signed in as a parent, looking at the dashboard.',
             1 => 'Find whether this week\'s target was completed.',
             2 => 'Find where your child sits against the expected pace.',
             3 => 'Find the one concrete recommendation for next week.',
         ],
         'expect' => 'You could see, without hunting, whether the week was done, how the pace looks, and one clear next step.',
     ],
     'GD-02' => [
         'written_for' => '7fe6e161650e',
         'title' => 'An honest breakdown of progress',
         'goal' => 'Check the progress view groups work into clear, honest buckets.',
         'steps' => [
             0 => 'You are on the progress breakdown page.',
             1 => 'Look at how modules are grouped per subject.',
             2 => 'Notice the buckets: mastered, in review, working on, and upcoming.',
             3 => 'Notice Writing is shown as its own paper with its own track.',
         ],
         'expect' => 'The breakdown was clear and honest — nothing felt oversold, and Writing had its own place.',
     ],
     'GD-05' => [
         'written_for' => '3b730c37f58a',
         'title' => 'No games in the serious numbers',
         'goal' => 'Check the pace and readiness sections stay calm and factual, with no game-style celebration.',
         'steps' => [
             0 => 'You are on the parent dashboard.',
             1 => 'Find the pace and readiness sections.',
             2 => 'Look for any streak counters, badges, or celebration styling there.',
         ],
         'expect' => 'The pace and readiness sections were plain and factual — no streaks or celebration styling mixed in.',
     ],
     'SH-01' => [
         'written_for' => 'eba3d0ced964',
         'title' => 'Arriving lands you on the Voyage',
         'goal' => 'Check a signed-in child arrives on their Voyage map, and is never shown a percentage roadmap.',
         'steps' => [
             0 => 'You are signed in as a child, just arriving.',
             1 => 'Notice where you land — a sea map of islands (the Voyage).',
             2 => 'Look around the whole screen for any percentage or score roadmap.',
         ],
         'expect' => 'You landed on the Voyage map, and nowhere were you shown a percentage or score roadmap.',
     ],
     'SH-02' => [
         'written_for' => '918bf42178a0',
         'title' => 'This week\'s focus is highlighted',
         'goal' => 'Check the levels to work on this week stand out, without any numbers attached.',
         'steps' => [
             0 => 'You are on your Voyage.',
             1 => 'Look for the levels highlighted as this week\'s focus.',
             2 => 'Check that no target count, pace position, or percentage is shown next to them.',
         ],
         'expect' => 'This week\'s focus levels stood out clearly, with no counts or percentages attached.',
     ],
     'SH-03' => [
         'written_for' => 'b21a3291ef08',
         'title' => 'Tapping a level starts practice',
         'goal' => 'Check practice is entered by tapping a level on an island — not from a separate roadmap.',
         'steps' => [
             0 => 'You are on your Voyage.',
             1 => 'Find an open island and tap one of its levels.',
             2 => 'Notice that tapping the level is how you start practising.',
         ],
         'expect' => 'Tapping a level on an island took you straight into practising that topic.',
     ],
     'SH-04' => [
         'written_for' => '4e8cf0bd94b3',
         'title' => 'Your streak lives on the Voyage',
         'goal' => 'Check the child\'s streak is shown on the Voyage, not hidden on a separate dashboard.',
         'steps' => [
             0 => 'You are on your Voyage.',
             1 => 'Look for your streak somewhere on the map.',
             2 => 'Confirm you did not have to leave for a separate dashboard to see it.',
         ],
         'expect' => 'Your streak was visible right there on the Voyage.',
     ],
     'AM-01' => [
         'written_for' => '4bbb53c77219',
         'title' => 'A trail of islands, each a chain of levels',
         'goal' => 'Check the Voyage reads as a trail of islands, each holding levels, showing conquered counts not percentages.',
         'steps' => [
             0 => 'You are on your Voyage.',
             1 => 'Look at the trail of painted islands along the sea.',
             2 => 'Notice each island holds a chain of levels (one per topic), in order.',
             3 => 'Notice each island shows how many levels you\'ve conquered — a count, never a percentage.',
         ],
         'expect' => 'The Voyage was a trail of islands, each showing a conquered-level count and no percentages.',
     ],
     'AL-01' => [
         'written_for' => '5948dcd01fd1',
         'title' => 'Pick a child and see recent activity',
         'goal' => 'Check the team can choose a child and see their recent activity, newest first.',
         'steps' => [
             0 => 'You are in the team admin area, on the Student Logs page.',
             1 => 'Use the picker to choose the test child named "Test Explorer (AL)".',
             2 => 'Look at the timeline that appears.',
         ],
         'expect' => 'The child\'s recent activity appeared with the newest items at the top.',
     ],
     'AL-02' => [
         'written_for' => '1e5c51f57a04',
         'title' => 'The timeline spans the whole journey',
         'goal' => 'Check the log shows every kind of moment, not just one.',
         'steps' => [
             0 => 'Choose the test child named "Test Explorer (AL)" in the picker.',
             1 => 'Scan down the timeline.',
             2 => 'Look for a practice attempt, a mastered module, an essay, a finished day, and a help request.',
         ],
         'expect' => 'Each of those different moments showed up in the timeline with a clear, readable summary.',
     ],
     'AL-03' => [
         'written_for' => 'e0ca0c2b5cc0',
         'title' => 'It is team-only',
         'goal' => 'Check the log lives inside the team admin area and is not something a family can reach.',
         'steps' => [
             0 => 'Notice this page sits inside the team admin area (the /admin section).',
             1 => 'Confirm it reads like a view of existing records, not a new form that collects anything.',
         ],
         'expect' => 'It was clearly an internal team view, read-only, with nothing new being collected.',
     ],
     'PN-01' => [
         'written_for' => '9640e307d4e8',
         'title' => 'Your device registers for alerts',
         'goal' => 'Check the parent app installs and registers for notifications when you allow them.',
         'steps' => [
             0 => 'Follow the setup panel to install the parent app.',
             1 => 'Open it and sign in with the test parent login shown above.',
             2 => 'When it asks to send notifications, tap Allow.',
         ],
         'expect' => 'The app installed and accepted notification permission without error.',
         'note' => 'Delivery of live alerts (essay marked, milestones) opens for testing once the push server is switched on — this step just confirms the device registers.',
     ],
 ];
    }

    /**
     * The hand-written wording for a scenario, if it still matches the current spec.
     *
     * @return array<string, mixed>|null
     */
    public static function current(string $id, ?string $specHash): ?array
    {
        $entry = self::all()[strtoupper($id)] ?? null;

        return $entry !== null && $entry['written_for'] === $specHash ? $entry : null;
    }

    /**
     * Scenario ids whose hand-written wording no longer matches their spec (or whose scenario is gone).
     *
     * @return array<int, string>
     */
    public static function outdated(): array
    {
        return array_values(array_filter(
            array_keys(self::all()),
            fn (string $id): bool => self::current($id, GherkinScenarios::find($id)['spec_hash'] ?? null) === null,
        ));
    }
}
