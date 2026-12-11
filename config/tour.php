<?php

/**
 * The first-run overworld tour (TR-02/03/07) — Smooth walks a new voyager through
 * her Voyage home, one chapter at a time, spotlighting each area. The final chapter
 * is interactive: she taps her first island to sail in, and the tour continues on
 * the island (IslandTour) and then inside a lesson (LessonTour).
 *
 * Each chapter: title, Smooth pose (wave|cheer|chart), a CSS `target` to spotlight
 * (null = a centred card), `interactive` (true = let her tap the spotlit element to
 * continue, no Next button), and ordered child-layer `lines`.
 */
return [

    'title' => 'Your tour of the ship',
    'chapters' => [
        [
            'key' => 'welcome', 'title' => 'Welcome aboard!', 'pose' => 'wave', 'target' => null, 'interactive' => false,
            'lines' => [
                'Ahoy! I’m Smooth, your turtle first mate. 🐢',
                'Let me show you around your ship — tap Next to sail on.',
            ],
        ],
        [
            'key' => 'map', 'title' => 'Your Voyage map', 'pose' => 'chart', 'target' => '.vy-map-col', 'interactive' => false,
            'lines' => [
                'This is your sea! Every island is a skill, and every stop on it is something to learn.',
                'The glowing islands are where to sail this week.',
            ],
        ],
        [
            'key' => 'legend', 'title' => 'The island list', 'pose' => 'chart', 'target' => '.vy-legend', 'interactive' => false,
            'lines' => [
                'This list names every island and shows which are open, locked, or glowing for this week.',
                'It’s your quick key to the whole map.',
            ],
        ],
        [
            'key' => 'orders', 'title' => 'Captain’s Orders', 'pose' => 'chart', 'target' => '.co-rail', 'interactive' => true,
            'hint' => 'Tap your Orders scroll to unroll it 📜',
            'lines' => [
                'This rolled-up scroll on the left is your Captain’s Orders.',
                'Give it a tap to unroll it and see today’s plan!',
            ],
        ],
        [
            'key' => 'tab-orders', 'title' => 'The Orders tab', 'pose' => 'chart', 'target' => '[data-tour="tab-orders"]', 'show_tab' => 'orders', 'interactive' => false,
            'lines' => [
                'Four tabs live up here — let me walk you through each one. This first is your Orders.',
                'Start with your Morning Tide, then finish the lessons listed for today.',
                'Each one checks off as you master it — that’s how you stay on course for your big exam.',
            ],
        ],
        [
            // CL-20: show where Join class is — the app is the only way into class.
            'key' => 'class', 'title' => 'Your live class', 'pose' => 'chart', 'target' => '[data-tour="orders-class"]', 'show_tab' => 'orders', 'interactive' => false,
            'lines' => [
                'On class days your class appears here. Tap Join class when it opens — the app is the way in.',
                'Before class, do the “Before class” topics; after class, the drills help it stick.',
                'Your crew and this week’s board are here too. 🐬',
            ],
        ],
        [
            'key' => 'tab-journal', 'title' => 'Your Ship’s Log', 'pose' => 'chart', 'target' => '[data-tour="tab-journal"]', 'show_tab' => 'journal', 'interactive' => false,
            'lines' => [
                'Your Ship’s Log keeps every streak you’re building — reading, vocabulary, writing and the map — and the milestones you’ve passed. 🔥',
                'Below them is your day-by-day record: a proud trail of everywhere you’ve sailed. Now let’s go conquer an island!',
            ],
        ],
        [
            'key' => 'sail', 'title' => 'Let’s sail in!', 'pose' => 'cheer', 'target' => '.vy-island.is-current', 'interactive' => true,
            'hint' => 'Tap the glowing island to keep going 👆',
            'lines' => [
                'Ready? Tap this glowing island to sail in and see its stops!',
            ],
        ],
    ],
];
