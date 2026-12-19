@extends('layouts.public')

@section('title', 'How we teach — the SmoothSeas learning method and the research behind it')
@section('description', 'How SmoothSeas teaches SEA Math and English: a short daily mission, lesson first, practice with help that fades, learned then mastered, and a safety net when a child is stuck — with the research behind every choice.')

@section('signup_title', 'See the method in action.')
@section('signup_lede', 'Create your account in about 2 minutes — your child can start their first mission tonight.')

@section('styles')
<style>
    .hw-steps { display: grid; gap: 14px; counter-reset: step; margin-top: 18px; }
    .hw-step { position: relative; padding-left: 58px; }
    .hw-step::before { counter-increment: step; content: counter(step); position: absolute; left: 0; top: 0; width: 42px; height: 42px; border-radius: 50%; background: var(--teal); color: #fff; font-weight: 800; font-size: 1.15rem; display: grid; place-items: center; }
    .hw-step h3 { margin: 6px 0 4px; font-size: 1.1rem; }
    .hw-step p { margin: 0; }
    .hw-sec h2 { margin-bottom: 8px; }
    .hw-sec + .hw-sec { margin-top: 38px; }
    .hw-sec p + p, .hw-sec p + ul, .hw-sec ul + p { margin-top: 10px; }
    .hw-sec ul { padding-left: 1.2em; }
    .hw-sec li + li { margin-top: 6px; }
    .hw-why { margin-top: 14px; background: var(--teal-soft); border-radius: 14px; padding: 14px 16px; font-size: .95rem; }
    .hw-why strong:first-child { display: block; color: var(--teal-deep); margin-bottom: 4px; }
    .hw-ladder { display: grid; gap: 10px; margin-top: 14px; }
    .hw-rung { background: var(--card); border: 1px solid var(--line); border-left: 5px solid var(--gold); border-radius: 12px; padding: 12px 14px; }
    .hw-rung b { display: block; }
    .hw-table { width: 100%; border-collapse: collapse; font-size: .93rem; background: var(--card); border-radius: 14px; overflow: hidden; }
    .hw-table th, .hw-table td { text-align: left; vertical-align: top; padding: 10px 12px; border-bottom: 1px solid var(--line); }
    .hw-table th { color: var(--muted); font-size: .85rem; }
    .hw-scroll { overflow-x: auto; margin-top: 14px; }
    .hw-dont { display: grid; gap: 10px; margin-top: 14px; }
    .hw-note { color: var(--muted); font-size: .9rem; margin-top: 12px; }
    @media (max-width: 600px) {
        .hw-table thead { display: none; }
        .hw-table tr { display: grid; padding: 8px 0; border-bottom: 1px solid var(--line); }
        .hw-table td { border: 0; padding: 3px 12px; }
    }
</style>
@endsection

@section('content')
    <section class="ui-hero center">
        <div class="ui-wrap">
            <span class="ui-eyebrow">How we teach</span>
            <h1>A short mission every day, a safety net when it's hard, and mastery proven twice.</h1>
            <p class="ui-lede">This page shows exactly how SmoothSeas teaches your child, step by step, and the research behind each choice. We read the studies, looked at what schools and apps in the US, UK and Asia actually do, and kept what the evidence supports.</p>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap ui-narrow">

            <div class="hw-sec">
                <h2>The short version</h2>
                <div class="hw-steps">
                    <div class="hw-step"><h3>One mission a day</h3><p>About 10–15 minutes: a quick check on something learned a few days ago, today's level, and two exam-style practice questions. It always ends.</p></div>
                    <div class="hw-step"><h3>Lesson first</h3><p>A new level starts with Smooth teaching the idea, then worked examples, before any practice.</p></div>
                    <div class="hw-step"><h3>Practice with help</h3><p>Three rungs — Easy, Medium, Tricky — climbed three right answers in a row at a time. A miss gets a second try, with a clue on the easier rungs.</p></div>
                    <div class="hw-step"><h3>Learned, then Mastered</h3><p>Three first-try right answers on Tricky means <strong>Learned</strong>. A few days later, three Tricky questions with no help means <strong>Mastered</strong>.</p></div>
                    <div class="hw-step"><h3>A safety net</h3><p>If your child is stuck, we change the approach instead of repeating it, give it a rest overnight, and then tell you exactly what to try.</p></div>
                </div>
            </div>

            <div class="hw-sec">
                <h2>The daily mission</h2>
                <p>Every day your child gets one short mission. It mixes three things: a re-check of a level they learned a few days ago, the level they're working on now, and two questions written in the SEA exam's style. When the mission is done, it's done — Smooth says so, and a bonus round is there for children who want more.</p>
                <div class="hw-why"><strong>Why</strong>Spacing practice out over days and mixing topics are two of the best-supported findings in learning science (<a href="https://doi.org/10.1177/1529100612453266">Dunlosky et al., 2013</a>). In a large randomised trial with 7th-graders, mixed practice scored about 62% on a later test against about 38% for practising one topic at a time (<a href="https://ies.ed.gov/ncee/wwc/Study/88770">Rohrer et al., 2020</a>). We add exam-style questions every day because catching up below grade level doesn't by itself raise exam scores: in India's Mindspark trial, children gained a lot on their own level but not on grade-level school exams (<a href="https://econ.ucsd.edu/~kamurali/papers/Published%20Articles/Disrupting_education_AER.pdf">Muralidharan et al., 2019</a>).</div>
            </div>

            <div class="hw-sec">
                <h2>Lesson first</h2>
                <p>Every new level opens with a short interactive lesson where Smooth teaches the idea, then three worked examples where your child predicts the next step before seeing it. Only then does practice open. A child who already knows the level can skip ahead with a quick check.</p>
                <div class="hw-why"><strong>Why</strong>For children in primary school, being taught first works better than struggling first: a review of 53 studies found "problem-solving first" helped older students, but for grades 2–5 the advantage went to instruction first (<a href="https://www.x-mol.com/paper/1406031499744456704">Sinha &amp; Kapur, 2021</a>). Worked examples help beginners most, and the help should fade as they gain skill, because guidance that helps a novice gets in the way of someone who already knows it (<a href="https://doi.org/10.1207/S15326985EP3801_4">Kalyuga et al., 2003</a>).</div>
            </div>

            <div class="hw-sec">
                <h2>Practice with help that fades</h2>
                <p>Practice climbs three rungs: Easy, Medium and Tricky. Three right answers in a row clears a rung. When your child gets one wrong, they always get a second try, and the help fades as they climb: on Easy a clue appears straight away, on Medium a “Need a clue?” button is there if they want it, and on Tricky there are no clues. On Easy and Medium a right second try still counts — unless it came after a clue: clues are free, but a clued answer neither counts toward the three in a row nor breaks it. On Tricky, only first-try answers count toward the climb, because that's where we check they can do it alone. Asking for help never takes away progress they've already made.</p>
                <div class="hw-why"><strong>Why</strong>Step-by-step help is what makes tutoring work. A major review found tutoring systems that give feedback on each step came close to a human tutor (effect size 0.76 against 0.79), while systems that only marked the final answer reached 0.31 (<a href="https://eric.ed.gov/?id=EJ946764">VanLehn, 2011</a>). Parents and children complain most about apps where one mistake wipes out progress, and children avoid asking for help when it costs them points (<a href="https://www.educationnext.org/comparing-online-ai-assisted-learning-students-view-khan-academy-khanmigo/">a student's account in Education Next</a>) — so help never costs visible progress here.</div>
            </div>

            <div class="hw-sec">
                <h2>Learned, then Mastered</h2>
                <p>Three first-try right answers on Tricky marks a level <strong>Learned</strong>. Two days later, it comes back in the daily mission as a three-question re-check with no hints. Pass it and the level is <strong>Mastered</strong>. Miss it and the level goes back to Medium practice for a short top-up — not back to the start.</p>
                <div class="hw-why"><strong>Why</strong>Doing well while help is on hand is not the same as being able to do it alone. In a large trial, students with unrestricted ChatGPT access did better during practice but 17% worse on the exam (<a href="https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html">Bastani et al., 2025</a>). A later, unaided re-check is the honest test. We keep "three in a row" as the rule because research comparing mastery rules found a simple streak works nearly as well as complex statistical models (<a href="https://is.muni.cz/publication/1392193/en/Experimental-Analysis-of-Mastery-Learning-Criteria/Pelanek-Rihak">Pelánek &amp; Řihák, 2017</a>).</div>
            </div>

            <div class="hw-sec">
                <h2>Spaced review</h2>
                <p>A mastered level doesn't disappear. Two weeks later it comes back in a mission as a short three-question review, so it's still there on exam day.</p>
                <div class="hw-why"><strong>Why</strong>Memory fades without review, and spreading review out over time is far more durable than cramming (<a href="https://doi.org/10.1177/1529100612453266">Dunlosky et al., 2013</a>).</div>
            </div>

            <div class="hw-sec">
                <h2>When your child is stuck</h2>
                <p>Some topics just don't click the first time. Repeating the same practice rarely fixes that, so we cap the struggle and change the approach. We count your child as stuck when they miss two questions in a row even after a second try (three on Easy), or answer ten questions on one rung without clearing it.</p>
                <div class="hw-ladder">
                    <div class="hw-rung"><b>First time stuck: Smooth re-teaches</b>Practice pauses and Smooth walks back through the lesson, helping with the exact rule they missed. Your child then shows they've got it by typing two answers, and goes back to practice on the same rung.</div>
                    <div class="hw-rung"><b>Stuck again: rest and a different way in</b>The level rests until tomorrow — the mission ends kindly and your child carries on with other levels. Tomorrow it reopens with a warm-up on the skill it builds on, and the worked examples again, before practice.</div>
                    <div class="hw-rung"><b>Still stuck: we tell you</b>You get a short note naming the level, what your child is getting wrong, and a two-minute thing to try at home. Their teacher sees it too. Your child is never shown "failed" — the level simply stays open.</div>
                </div>
                <div class="hw-why"><strong>Why</strong>Researchers call it "wheel-spinning": about a third of students don't master a skill within ten tries, and more of the same practice barely helps them (<a href="https://files.eric.ed.gov/fulltext/ED594575.pdf">Beck &amp; Gong, 2013</a>). Leading programmes cap it the same way — ASSISTments stops at ten problems a day and flags the teacher; Zearn alerts the teacher after three rounds of extra help (<a href="https://help.zearn.org/hc/en-us/articles/236239188">Zearn</a>). Messages to parents work best when they are specific: automated texts to parents cut course failures by 27% (<a href="https://www.povertyactionlab.org/node/2353">Bergman &amp; Chan, 2021</a>).</div>
            </div>

            <div class="hw-sec">
                <h2>Where the AI fits</h2>
                <p>Smooth is an AI companion, but the AI is a helper, not the teacher. Lessons, hints and worked examples are written and checked by people. Smooth's chat helps your child put a rule into their own words and answers questions about the lesson — it is told never to give away a practice answer, every message is safety-checked, and each child has a daily time cap and a spending cap.</p>
                <div class="hw-why"><strong>Why</strong>Unguarded AI help can harm learning: in the same trial, students given plain ChatGPT did 17% worse on the exam, while a tutor version that gave hints instead of answers largely avoided the harm (<a href="https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html">Bastani et al., 2025</a>). At scale, Khan Academy's AI tutor did about as well as ordinary Khan practice, and students used it in only 17% of the sessions where they made a mistake (<a href="https://www.nber.org/papers/w35620">NBER, 2026</a>; <a href="https://www.kqed.org/mindshift/66662/students-didnt-get-answers-from-khanmigo-they-didnt-want-its-questions-either">KQED</a>).</div>
            </div>

            <div class="hw-sec">
                <h2>What results to expect</h2>
                <p>We won't promise miracles. Well-run learning apps tested in large, independent trials typically add about 0.1–0.2 standard deviations to test scores — roughly a few months of extra progress over a school year — and the gains come from regular, active use, not from simply having an account (<a href="https://www.educ.cam.ac.uk/research/programmes/sparx/SparxKeyFindings.pdf">Sparx / University of Cambridge</a>). Paired with a real teacher in our live classes, that steady daily practice is what we're built for.</p>
                <p>We report your child's progress against their own starting point, and we tell you plainly when a topic isn't moving.</p>
            </div>

            <div class="hw-sec">
                <h2>What we deliberately do not do</h2>
                <div class="hw-dont">
                    <div class="ui-card"><strong>No cameras or screen recording.</strong> We notice guessing and idling from the answers themselves.</div>
                    <div class="ui-card"><strong>No rewards tied to basics.</strong> Coins and celebrations are extras — never snacks, breaks or anything a child needs.</div>
                    <div class="ui-card"><strong>No "2x learning" promises.</strong> Alpha School / 2 Hour Learning in the US claims its students learn twice as fast, but that figure is self-reported with no comparison group; in its own data, only about 4 in 10 students doubled their pace in both subjects (<a href="https://fortune.com/2026/11/14/alpha-school-ai-students-tuition-learning-goals">Fortune, 2026</a>). We took the parts the evidence supports — short focused blocks, mastery before moving on, clear daily goals — and left the rest.</div>
                    <div class="ui-card"><strong>No score that crashes after one mistake.</strong> Progress you've earned stays earned.</div>
                </div>
            </div>

            <div class="hw-sec">
                <h2>The research behind it</h2>
                <div class="hw-scroll">
                    <table class="hw-table">
                        <thead><tr><th>Study</th><th>What it found</th><th>What we do because of it</th></tr></thead>
                        <tbody>
                            <tr><td><a href="https://eric.ed.gov/?id=EJ946764">VanLehn (2011)</a></td><td>Step-by-step feedback comes close to a human tutor (0.76 vs 0.79); answer-only feedback reaches 0.31.</td><td>Hints and worked steps on every question.</td></tr>
                            <tr><td><a href="https://files.eric.ed.gov/fulltext/ED594575.pdf">Beck &amp; Gong (2013)</a></td><td>About a third of students "wheel-spin" — not mastering within ten tries, and more practice barely helps.</td><td>Cap the struggle and change the approach.</td></tr>
                            <tr><td><a href="https://www.x-mol.com/paper/1406031499744456704">Sinha &amp; Kapur (2021)</a></td><td>For grades 2–5, instruction first beats problem-solving first.</td><td>Lesson first, then examples, then practice.</td></tr>
                            <tr><td><a href="https://is.muni.cz/publication/1392193/en/Experimental-Analysis-of-Mastery-Learning-Criteria/Pelanek-Rihak">Pelánek &amp; Řihák (2017)</a></td><td>A simple "N in a row" rule is nearly as accurate as complex models.</td><td>Keep three in a row; add an unaided re-check.</td></tr>
                            <tr><td><a href="https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html">Bastani et al. (2025)</a></td><td>Unrestricted ChatGPT raised practice scores but cut exam scores 17%.</td><td>AI as a guarded helper; mastery proven without help.</td></tr>
                            <tr><td><a href="https://ies.ed.gov/ncee/wwc/Study/88770">Rohrer et al. (2020)</a></td><td>Mixed practice beat one-topic practice, about 62% vs 38%.</td><td>Daily missions mix review with new work.</td></tr>
                            <tr><td><a href="https://econ.ucsd.edu/~kamurali/papers/Published%20Articles/Disrupting_education_AER.pdf">Muralidharan et al. (2019)</a></td><td>Big gains at the child's own level, but none on grade-level exams.</td><td>Exam-style practice questions in every mission.</td></tr>
                            <tr><td><a href="https://www.povertyactionlab.org/node/2353">Bergman &amp; Chan (2021)</a></td><td>Specific texts to parents cut course failures 27%.</td><td>A specific note when your child is stuck.</td></tr>
                        </tbody>
                    </table>
                </div>
                <p class="hw-note">Want the detail? Our full research summary covers programmes in the US, UK and Asia, the studies above, and what parents and teachers say about them. Ask us for a copy on a <a href="{{ route('book.call') }}">free call</a>, or read the <a href="{{ route('faq') }}">FAQ</a>.</p>
            </div>

        </div>
    </section>
@endsection
