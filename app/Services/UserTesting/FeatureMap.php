<?php

namespace App\Services\UserTesting;

/**
 * The only hand-kept layer of the test-drive: for each feature (by scenario-ID prefix) where it
 * sits in the chooser, which screen each kind of tester lands on, and the demo state that screen
 * needs. Titles, steps and expected results are NOT here — they come straight from the Gherkin
 * (GherkinScenarios), so they can never drift from the specs.
 *
 * Keys per prefix:
 *  - group:     chooser section (see GROUPS)
 *  - persona:   who a scenario signs in as when its wording doesn't say (child|parent|admin|guest)
 *  - start:     [persona => path]; {child} and {module} are filled in by ScenarioFixtures
 *  - state:     [persona => demo state] (see ScenarioFixtures::STATES); default "ready"
 *  - scenarios: [id => overrides] — persona/start/state/delayed for one scenario
 *  - device:    tested on the installed app, not in the embedded preview
 *  - briefing:  true keeps Smooth's once-a-day briefing (it is dismissed for every other feature)
 *  - delayed:   [at, label] — only testable at a set time; `delayed_when` limits it to matching scenarios
 *  - sources:   extra implementation paths, on top of the ones git history finds (ScenarioSources)
 *
 * A feature file with no entry here still shows up (group "Not yet mapped", signed in as the
 * persona its wording implies); UserTestingCatalogCompletenessTest fails until it is mapped.
 */
class FeatureMap
{
    public const GROUPS = [
        'Student — the Voyage',
        'Student — learning',
        'SEA exam prep',
        'Sign-up & onboarding',
        'Parents',
        'Classes, crews & homework',
        'Public website',
        'Help & friction',
        'Team / Admin',
        'Device apps',
        'Not yet mapped',
    ];

    private const VOYAGE = 'Student — the Voyage';

    private const LEARN = 'Student — learning';

    private const SEA = 'SEA exam prep';

    private const ONBOARD = 'Sign-up & onboarding';

    private const PARENTS = 'Parents';

    private const CLASSES = 'Classes, crews & homework';

    private const SITE = 'Public website';

    private const HELP = 'Help & friction';

    private const ADMIN = 'Team / Admin';

    private const DEVICE = 'Device apps';

    /** Features never offered in the tool: UT is the tool itself, which cannot test itself. */
    public const EXCLUDED = ['UT'];

    /** Where each persona lands when a feature doesn't say otherwise. */
    public const HOME = [
        'child' => '/voyage',
        'parent' => '/guardian/dashboard',
        'admin' => '/admin',
        'guest' => '/',
    ];

    /**
     * @return array<string, array<string, mixed>>
     */
    public static function all(): array
    {
        $child = ['child' => '/voyage'];

        return [
            // ── Student — the Voyage ─────────────────────────────────────────
            'SH' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => $child],
            'AM' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => $child],
            'IR' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => $child],
            'CO' => ['group' => self::VOYAGE, 'briefing' => true, 'persona' => 'child', 'start' => $child],
            'DM' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => ['child' => '/mission']],
            'SL' => ['group' => self::VOYAGE, 'sources' => ['app/Livewire/CaptainsOrders.php', 'resources/views/livewire/captains-orders.blade.php', 'app/Services/Motivation/TodaysOrders.php'], 'persona' => 'child', 'start' => $child],
            'SE' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => $child],
            'ML' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => $child],
            'CE' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => $child],
            'VC' => ['group' => self::VOYAGE, 'persona' => 'child', 'start' => $child],
            // Smooth's how-to guides only show to a child who has not dismissed them yet.
            'SG' => ['group' => self::VOYAGE, 'briefing' => true, 'persona' => 'child', 'start' => $child, 'state' => ['child' => 'guides_unseen']],
            'TP' => ['group' => self::VOYAGE, 'briefing' => true, 'persona' => 'child', 'start' => $child, 'state' => ['child' => 'guides_unseen']],
            'PC' => ['group' => self::VOYAGE, 'briefing' => true, 'sources' => ['app/Services/Pacing/PaceCalculator.php', 'app/Services/Pacing/CapResolver.php', 'config/pacing.php', 'app/Console/Commands/WeeklyPaceRecalculation.php'], 'persona' => 'child', 'start' => ['child' => '/voyage', 'parent' => '/guardian/progress']],

            // ── Student — learning ──────────────────────────────────────────
            'LL' => ['group' => self::LEARN, 'persona' => 'child', 'start' => ['child' => '/practice/{module}'], 'state' => ['child' => 'practice_unlocked']],
            'TU' => ['group' => self::LEARN, 'persona' => 'child', 'start' => ['child' => '/practice/{module}/tutorial'], 'state' => ['child' => 'lesson_done']],
            'LE' => ['group' => self::LEARN, 'persona' => 'child', 'start' => ['child' => '/practice/{module}/lesson', 'admin' => '/admin/lessons']],
            'DR' => ['group' => self::LEARN, 'persona' => 'child', 'start' => ['child' => '/morning-tide', 'admin' => '/admin/reading-passages']],
            'DV' => ['group' => self::LEARN, 'persona' => 'child', 'start' => ['child' => '/morning-tide']],
            'WR' => ['group' => self::LEARN, 'persona' => 'child', 'start' => ['child' => '/writing', 'parent' => '/guardian/progress']],
            'WB' => ['group' => self::LEARN, 'persona' => 'child', 'start' => ['child' => '/writing', 'admin' => '/admin']],
            'DG' => ['group' => self::ONBOARD, 'persona' => 'child', 'start' => ['child' => '/diagnostic', 'parent' => '/guardian/dashboard'], 'state' => ['child' => 'before_diagnostic']],
            'RR' => ['group' => self::ONBOARD, 'persona' => 'child', 'start' => ['child' => '/voyage', 'parent' => '/guardian/dashboard'], 'state' => ['child' => 'weak_areas_before_diagnostic', 'parent' => 'weak_areas_before_diagnostic']],

            // ── SEA exam prep ───────────────────────────────────────────────
            'PB' => ['group' => self::SEA, 'persona' => 'child',
                'start' => ['child' => '/past-papers', 'parent' => '/guardian/progress', 'admin' => '/admin/sea-paper-results'],
                'state' => ['child' => 'sea_ready', 'parent' => 'sea_ready'],
                'scenarios' => [
                    'PB-01' => ['persona' => 'admin', 'start' => '/admin/past-paper-questions'],
                    'PB-02' => ['persona' => 'admin', 'start' => '/admin/sea-objectives'],
                    'PB-03' => ['persona' => 'admin', 'start' => '/admin/sea-objectives'],
                    'PB-04' => ['persona' => 'admin', 'start' => '/admin/past-paper-questions'],
                    'PB-05' => ['state' => 'sea_paper_sat'],
                    'PB-24' => ['persona' => 'parent', 'state' => 'sea_paper_sat'],
                    'PB-25' => ['persona' => 'admin', 'state' => 'sea_paper_sat'],
                ]],
            'RQ' => ['group' => self::SEA, 'persona' => 'child',
                'start' => ['child' => '/past-papers', 'parent' => '/guardian/progress'],
                'state' => ['child' => 'sea_partial', 'parent' => 'sea_partial'],
                'scenarios' => ['RQ-14' => ['start' => '/mission']]],
            'PP' => ['group' => self::SEA, 'sources' => ['app/Http/Controllers/PastPaperController.php', 'app/Services/PastPapers/PastPaperService.php', 'app/Services/PastPapers/PaperDigitiser.php', 'app/Models/PaperSitting.php', 'app/Models/PaperSubmission.php', 'app/Models/PaperAnswer.php', 'app/Filament/Pages/PastPaperDraftReview.php'], 'persona' => 'parent', 'start' => ['parent' => '/guardian/students/{child}/past-papers', 'child' => '/voyage', 'admin' => '/admin/past-paper-draft-review']],
            'SS' => ['group' => self::SEA, 'sources' => ['app/Services/Pacing/SprintPlanner.php', 'app/Services/Pacing/PlanOverview.php', 'app/Livewire/GuardianProgress.php', 'resources/views/livewire/guardian-progress.blade.php'], 'persona' => 'parent', 'start' => ['parent' => '/guardian/progress', 'child' => '/voyage', 'admin' => '/admin/student-plans']],
            'ED' => ['group' => self::SEA, 'persona' => 'child', 'start' => ['child' => '/voyage', 'parent' => '/guardian/progress', 'admin' => '/admin/gradebook']],

            // ── Sign-up & onboarding ───────────────────────────────────────
            'OV' => ['group' => self::ONBOARD, 'persona' => 'child', 'start' => ['child' => '/onboard'], 'state' => ['child' => 'brand_new']],
            'CS' => ['group' => self::ONBOARD, 'persona' => 'guest', 'start' => ['guest' => '/onboard', 'child' => '/voyage', 'parent' => '/family'], 'state' => ['child' => 'pending_confirmation', 'parent' => 'pending_confirmation'],
                // Signing up and signing back in happen signed out.
                'scenarios' => array_fill_keys(['CS-01', 'CS-12', 'CS-13', 'CS-14', 'CS-22', 'CS-23'], ['persona' => 'guest'])
                    + ['CS-03' => ['persona' => 'guest', 'start' => '/go'], 'CS-17' => ['persona' => 'guest', 'start' => '/go']]],
            'GO' => ['group' => self::ONBOARD, 'persona' => 'guest', 'start' => ['guest' => '/register', 'parent' => '/guardian/dashboard', 'child' => '/voyage'],
                // Registering happens signed out; the later steps each stop at their own gate.
                'scenarios' => array_fill_keys(['GO-01', 'GO-09', 'GO-12', 'GO-15', 'GO-16', 'GO-17'], ['persona' => 'guest'])
                    + array_fill_keys(['GO-02', 'GO-10', 'GO-11', 'GO-14'], ['persona' => 'parent', 'state' => 'parent_unverified', 'start' => '/verify-email'])
                    + array_fill_keys(['GO-03', 'GO-18'], ['persona' => 'parent', 'state' => 'parent_no_child'])
                    + ['GO-04' => ['persona' => 'parent', 'state' => 'parent_no_child', 'start' => '/child-setup'],
                        'GO-19' => ['persona' => 'parent', 'state' => 'parent_no_child', 'start' => '/child-setup'],
                        // Signed out on purpose: the tester signs in as GO-05-kid-usr and watches where it goes.
                        'GO-05' => ['persona' => 'guest', 'state' => 'before_diagnostic', 'start' => '/login']]],
            'PW' => ['group' => self::ONBOARD, 'persona' => 'parent', 'start' => ['parent' => '/parent-setup', 'guest' => '/register'], 'state' => ['parent' => 'parent_not_onboarded']],
            'WZ' => ['group' => self::ONBOARD, 'persona' => 'parent', 'start' => ['parent' => '/guardian/dashboard', 'guest' => '/start'], 'state' => ['parent' => 'parent_no_child']],
            'OC' => ['group' => self::ONBOARD, 'persona' => 'guest', 'start' => ['guest' => '/book-a-call', 'admin' => '/admin/onboarding-calls']],

            // ── Parents ────────────────────────────────────────────────────
            'GD' => ['group' => self::PARENTS, 'persona' => 'parent', 'start' => ['parent' => '/guardian/dashboard'],
                'scenarios' => ['GD-02' => ['start' => '/guardian/progress'], 'GD-08' => ['start' => '/guardian/progress']]],
            'PH' => ['group' => self::PARENTS, 'sources' => ['app/Livewire/GuardianDashboard.php', 'resources/views/livewire/guardian-dashboard.blade.php'], 'persona' => 'parent', 'start' => ['parent' => '/guardian/dashboard'], 'scenarios' => ['PH-05' => ['start' => '/guardian/progress'], 'PH-06' => ['start' => '/family']]],
            'PU' => ['group' => self::PARENTS, 'sources' => ['app/Livewire/GuardianDashboard.php', 'resources/views/livewire/guardian-dashboard.blade.php', 'app/Livewire/GuardianProgress.php', 'resources/views/livewire/guardian-progress.blade.php', 'app/Livewire/GuardianFamily.php', 'resources/views/livewire/guardian-family.blade.php'], 'persona' => 'parent', 'start' => ['parent' => '/guardian/dashboard'], 'scenarios' => ['PU-04' => ['start' => '/family'], 'PU-05' => ['start' => '/guardian/progress'], 'PU-06' => ['start' => '/guardian/progress']]],
            'GF' => ['group' => self::PARENTS, 'persona' => 'parent', 'start' => ['parent' => '/family']],
            'GA' => ['group' => self::PARENTS, 'persona' => 'parent', 'start' => ['parent' => '/account']],
            'PD' => ['group' => self::PARENTS, 'sources' => ['app/Console/Commands/SendDailyTaskSummaries.php', 'app/Livewire/GuardianAccount.php'], 'persona' => 'parent', 'start' => ['parent' => '/account']],
            'HM' => ['group' => self::PARENTS, 'persona' => 'parent', 'start' => ['parent' => '/guardian/progress', 'admin' => '/admin/student-progress']],

            // ── Classes, crews & homework ──────────────────────────────────
            'CL' => ['group' => self::CLASSES, 'persona' => 'child', 'start' => ['child' => '/voyage', 'parent' => '/guardian/class', 'admin' => '/admin/live-class'], 'state' => ['child' => 'class_today', 'parent' => 'class_today'],
                'delayed' => ['at' => '18:30', 'label' => 'class time (Mon, Wed, Fri at 18:30)'], 'delayed_when' => '/\\b(join|joins|starts|in class|during class|live)\\b/i'],
            'ZM' => ['group' => self::CLASSES, 'persona' => 'child', 'start' => ['child' => '/voyage', 'admin' => '/admin/live-class'], 'state' => ['child' => 'class_now'],
                'delayed' => ['at' => '18:30', 'label' => 'class time (Mon, Wed, Fri at 18:30)']],
            'HW' => ['group' => self::CLASSES, 'persona' => 'child', 'start' => ['child' => '/homework', 'parent' => '/guardian/students/{child}/homework', 'admin' => '/admin/homework-assignments'], 'state' => ['child' => 'homework_set', 'parent' => 'homework_set']],
            'CP' => ['group' => self::CLASSES, 'persona' => 'parent', 'start' => ['parent' => '/guardian/class', 'child' => '/voyage', 'admin' => '/admin/class-plan-topics']],
            'CW' => ['group' => self::CLASSES, 'sources' => ['app/Livewire/CrewRoom.php', 'resources/views/livewire/crew-room.blade.php', 'app/Filament/Pages/Crews.php'], 'persona' => 'child', 'start' => ['child' => '/crew', 'parent' => '/family', 'admin' => '/admin/crews']],
            'TC' => ['group' => self::CLASSES, 'persona' => 'admin', 'start' => ['admin' => '/admin/crews', 'child' => '/crew']],
            'XP' => ['group' => self::CLASSES, 'persona' => 'child', 'start' => ['child' => '/crew', 'parent' => '/family', 'admin' => '/admin/crews']],
            'TD' => ['group' => self::CLASSES, 'persona' => 'admin', 'start' => ['admin' => '/admin']],
            'AP' => ['group' => self::ADMIN, 'sources' => ['app/Filament/Pages/PacingSettings.php', 'app/Console/Commands/PacingCapReport.php'], 'persona' => 'admin', 'start' => ['admin' => '/admin/pacing-settings']],
            'CV' => ['group' => self::ADMIN, 'sources' => ['app/Filament/Resources/StudentPlans/StudentPlanResource.php', 'app/Filament/Resources/StudentPlans/Tables/StudentPlansTable.php'], 'persona' => 'admin', 'start' => ['admin' => '/admin/student-plans']],

            // ── Public website ─────────────────────────────────────────────
            'LP' => ['group' => self::SITE, 'persona' => 'guest', 'start' => ['guest' => '/']],
            'AB' => ['group' => self::SITE, 'persona' => 'guest', 'start' => ['guest' => '/about']],
            'FQ' => ['group' => self::SITE, 'persona' => 'guest', 'start' => ['guest' => '/faq']],
            'CU' => ['group' => self::SITE, 'persona' => 'guest', 'start' => ['guest' => '/contact', 'admin' => '/admin/contact-messages']],
            'HT' => ['group' => self::SITE, 'persona' => 'guest', 'start' => ['guest' => '/how-we-teach']],
            'BLOG' => ['group' => self::SITE, 'persona' => 'guest', 'start' => ['guest' => '/blog']],
            'SEO' => ['group' => self::SITE, 'persona' => 'guest', 'start' => ['guest' => '/']],

            // ── Help & friction ────────────────────────────────────────────
            'HC' => ['group' => self::HELP, 'persona' => 'parent', 'start' => ['parent' => '/guardian/dashboard', 'child' => '/voyage', 'guest' => '/', 'admin' => '/admin/support-tickets'],
                'scenarios' => ['HC-01' => ['persona' => 'parent'], 'HC-02' => ['persona' => 'parent'], 'HC-03' => ['persona' => 'child'], 'HC-04' => ['persona' => 'parent'], 'HC-05' => ['persona' => 'guest']]],
            'FR' => ['group' => self::HELP, 'persona' => 'guest', 'start' => ['guest' => '/go', 'child' => '/voyage', 'parent' => '/guardian/dashboard']],

            // ── Team / Admin ───────────────────────────────────────────────
            'AC' => ['group' => self::ADMIN, 'persona' => 'admin', 'start' => ['admin' => '/admin/users']],
            'AG' => ['group' => self::ADMIN, 'persona' => 'admin', 'start' => ['admin' => '/admin/ai-usage/ai-usages', 'child' => '/voyage', 'parent' => '/guardian/progress']],
            'AL' => ['group' => self::ADMIN, 'persona' => 'admin', 'start' => ['admin' => '/admin/student-logs'], 'state' => ['admin' => 'active_history']],
            'LB' => ['group' => self::ADMIN, 'persona' => 'admin', 'start' => ['admin' => '/admin/lessons']],
            'QB' => ['group' => self::ADMIN, 'persona' => 'admin', 'start' => ['admin' => '/admin/import-questions']],
            'WT' => ['group' => self::ADMIN, 'persona' => 'admin', 'start' => ['admin' => '/admin/weekly-targets', 'child' => '/voyage', 'parent' => '/guardian/progress']],

            // ── Device apps (install the real app) ─────────────────────────
            'NA' => ['group' => self::DEVICE, 'persona' => 'child', 'start' => ['child' => '/voyage', 'parent' => '/guardian/dashboard'],
                'device' => ['app' => 'kids', 'intro' => 'These checks need the SmoothSeas app on a phone or tablet. Scan the code to install it — you only do this once.', 'permissions' => [
                    ['icon' => '🔔', 'title' => 'Notifications', 'how' => 'Tap Allow when the app asks to send notifications.'],
                ]]],
            'PN' => ['group' => self::DEVICE, 'persona' => 'parent', 'start' => ['parent' => '/guardian/dashboard', 'child' => '/voyage', 'admin' => '/admin/push-deliveries'],
                'device' => ['app' => 'parent', 'intro' => 'Push alerts go to a real device, so install the app to try them. Scan to install — once only.', 'permissions' => [
                    ['icon' => '🔔', 'title' => 'Notifications', 'how' => 'Tap Allow when the app asks. If you tapped Don’t allow, turn it on in Settings → SmoothSeas → Notifications.'],
                ]],
                'scenarios' => ['PN-01' => ['delayed' => ['at' => '18:30', 'label' => 'the next push alert']]]],
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    public static function for(string $prefix): ?array
    {
        return self::all()[strtoupper($prefix)] ?? null;
    }
}
