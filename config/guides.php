<?php

/**
 * Content for Smooth's guide — the contextual how-to shown on each student screen
 * (SG-01..05). Keyed by screen. Copy is child-layer ONLY: it explains what to do,
 * never pace, percentages, targets, or any guardian-gauge metric.
 *
 * Each guide: a title, a Smooth pose (wave|cheer|chart), and ordered lines.
 */
return [

    'practice' => [
        'title' => 'How practice works',
        'pose' => 'chart',
        'lines' => [
            'You climb three rungs — Easy, then Medium, then Tricky — getting a little trickier each time.',
            'Every question gives you two tries, so a slip is never the end. On Easy you get a clue, on Medium a clue if you ask, and on Tricky you show it’s yours!',
            'Get three right on your FIRST try on Tricky and you’ve learned it. Two days later, three more with no help make it Mastered. You’ve got this! 🐢',
        ],
    ],

    'voyage' => [
        'title' => 'How to sail your Voyage',
        'pose' => 'chart',
        'lines' => [
            'This is your sea! Each island is a skill to explore.',
            'The glowing islands are where to sail this week — tap one to start.',
            'Finish a stop’s loop to unlock the next island along the trail. Onward! 🗺️',
        ],
    ],

    'island' => [
        'title' => 'Exploring an island',
        'pose' => 'chart',
        'lines' => [
            'Each stop on this island is a level to conquer — follow the trail in order.',
            'Tap the next lit-up stop to open its lesson and practice.',
            'Clear every stop to master the whole island. One step at a time! 🏝️',
        ],
    ],

    'lesson' => [
        'title' => 'How lessons work',
        'pose' => 'wave',
        'lines' => [
            'Read one short step at a time, then tap “Got it — next”.',
            'On a “Your turn” question you get two tries. Then I show you the answer and why, and you carry on.',
            'Stuck on anything? Tap Ask Smooth in the corner — I’m always here. 📖',
        ],
    ],

    'writing' => [
        'title' => 'Your Writer’s Log',
        'pose' => 'wave',
        'lines' => [
            'This is your weekly writing challenge — take your time and do your best.',
            'When you send it, you’ll get warm feedback from Smooth’s crew.',
            'You’ll hear two things you did well and one to try next — never a grade. ✍️',
        ],
    ],

    // Shown as an ALERT when a mastered level has fallen due for review (LL-25).
    'review' => [
        'title' => 'A level needs a quick review! ⭐',
        'pose' => 'chart',
        'lines' => [
            'One of your levels is glowing red on the map: it’s time for its re-check, so keep it sharp before your star slips.',
            'Tap the red, pulsing stop to open its quick re-check.',
            'Answer three tricky questions right on the first try, with no help. Pass, and it’s Mastered for another two weeks!',
        ],
    ],

    // TP-01: first-time tips for the places a child reaches naturally.
    'orders' => [
        'title' => 'Your Captain’s Orders',
        'pose' => 'chart',
        'lines' => [
            'You are the Captain! Smooth, your first mate, writes up your orders each day.',
            'Tap an order to start it. Finished orders get a tick.',
            'The Ship’s Log tab is where you can look back at what you’ve done. 📜',
        ],
    ],

    'crew' => [
        'title' => 'Your crew',
        'pose' => 'wave',
        'lines' => [
            'Your crew is a small team of sailors learning just like you.',
            'Every bit of XP you earn helps your crew climb the board.',
            'Be kind in the chat. Every message is checked to keep it friendly. 🐢',
        ],
    ],

];
