@extends('layouts.public')

@section('title', 'SmoothSeas FAQ — SEA exam prep questions, answered')
@section('description', 'Answers to the questions Caribbean parents ask about SEA preparation with SmoothSeas — how the daily plan works, what it costs, and how your child stays on pace.')

@section('styles')
<style>
    .faq-group { font-size: .78rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--teal); margin: 30px 0 12px; }
    .faq-group:first-child { margin-top: 0; }
    .still { text-align: center; margin-top: 30px; }
    .still h3 { font-size: 1.2rem; }
    .still p { margin: 6px auto 16px; max-width: 30rem; }
    .still .ui-actions { justify-content: center; }
</style>
@endsection

@section('content')
    <section class="ui-hero center">
        <div class="ui-wrap">
            <span class="ui-eyebrow">FAQ</span>
            <h1>Questions parents ask us.</h1>
            <p class="ui-lede">Straight answers — no fine print. Anything we missed, ask us directly on a free call.</p>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap ui-narrow">
            <h2 class="faq-group">Getting started</h2>
            <div>
                <details class="ui-acc" open>
                    <summary>How do I sign up?</summary>
                    <div>Tap <a href="{{ route('register') }}"><strong>Create your account</strong></a> — {{ \App\Services\Auth\SocialProviders::signUpChoices() }}, about 2 minutes. Add your child, and we create their own login. Then get the apps, or just use the website on any device.</div>
                </details>
                <details class="ui-acc">
                    <summary>What exactly is SmoothSeas?</summary>
                    <div>SEA preparation built around <strong>live classes three evenings a week</strong> with a real teacher, and a tutor app your child uses between them. Every topic goes round one loop: the app <strong>introduces</strong> it before class, the class <strong>clarifies</strong> it, then the app <strong>tests and drills</strong> it until it sticks — across <strong>Math, English Language Arts and Writing</strong>. You see every step, and a weekly note from the teacher. The app's captain is <strong>Smooth</strong>, a patient turtle who guides your child through every screen.</div>
                </details>
                <details class="ui-acc">
                    <summary>Who is it for?</summary>
                    <div>Children in Standards 3–5 (roughly ages 9–11) preparing for the SEA. It works whether your child is <strong>on track, behind, or already ahead</strong> — the plan starts from a friendly diagnostic that finds where they truly are, not where a workbook assumes they should be.</div>
                </details>
                <details class="ui-acc">
                    <summary>When are the live classes?</summary>
                    <div>Monday, Wednesday and Friday evenings, {{ config('classes.timezone_label') }}:@include('partials.class-timetable')</div>
                </details>
                <details class="ui-acc">
                    <summary>When should we start?</summary>
                    <div>Ideally a year or more before the exam so the journey is calm and steady. Starting later is fine too — the platform compresses the route sensibly and prioritises what matters most for the remaining weeks. For the SEA 2027 class, starting now is perfect timing.</div>
                </details>
                <details class="ui-acc">
                    <summary>Does it replace school or extra lessons?</summary>
                    <div>SmoothSeas <strong>is the extra lessons</strong>, and it works alongside school. School teaches the syllabus; our live classes and the tutor app follow one SEA plan, so there is no need to juggle workbooks and separate lessons. What it replaces is the guessing: what to do today, and whether it is working.</div>
                </details>
            </div>
            <h2 class="faq-group">Learning &amp; progress</h2>
            <div>
                <details class="ui-acc">
                    <summary>How does it know what my child needs?</summary>
                    <div>Every child starts with a friendly diagnostic — low-stress, no timer, more like a game than a test. From that, the platform maps their whole journey, then <strong>re-plans it daily</strong>: breeze through a topic and they advance; struggle and it circles back gently. You never have to decide what comes next.</div>
                </details>
                <details class="ui-acc">
                    <summary>My child is behind. Will this make them feel bad?</summary>
                    <div>Never — this is the heart of the design. Your child never sees percentages, deficits or red-ink marks. When a rule is missed, <strong>Smooth re-teaches that exact rule</strong>, word by word, patiently, with no scolding. Catch-up pacing happens quietly in the background; streaks restart without shame. The pressure lives in your Parent Portal, where it belongs — with you, not on them.</div>
                </details>
                <details class="ui-acc">
                    <summary>My child is already strong. Is this still useful?</summary>
                    <div>Yes — uneven profiles are normal (strong in Math, wobbly in Writing, for example). Children who breeze through advance quickly instead of waiting, and the plan quietly routes extra practice at the strands that need it. Being ahead just means the voyage moves faster.</div>
                </details>
                <details class="ui-acc">
                    <summary>How much time does it take each day?</summary>
                    <div>On <strong>class nights</strong> (Monday, Wednesday and Friday): the live class — <strong>1 hour</strong> for Standards 3 &amp; 4, <strong>1½ hours</strong> for Standard 5 — plus a short app minimum. On <strong>other days</strong>, the app only: a short morning reading and vocabulary, the day's writing and the day's practice, usually 20–45 minutes. Practice is always <strong>unlimited</strong> for children who want more.</div>
                </details>
                <details class="ui-acc">
                    <summary>What does a re-teach actually look like?</summary>
                    <div>Say the rule is plurals with consonant + y. Smooth walks back through the lesson, explains the rule in one sentence, and helps your child say it in their own words. Then they type two answers to show they've got it and go back to practice on the same rung. If the level still doesn't click, it rests until tomorrow and comes back with a different approach, and if it's still hard after that, we send you a short note on what to try. It is never marked "failed". You see every re-teach in your weekly report. <a href="{{ route('how-we-teach') }}">How we teach</a> explains each step.</div>
                </details>
            </div>
            <h2 class="faq-group">How we teach (and the research behind it)</h2>
            <div>
                <details class="ui-acc">
                    <summary>What method does SmoothSeas use?</summary>
                    <div>One short mission a day (about 10–15 minutes) that mixes a re-check of something learned a few days ago, today's level, and two exam-style practice questions. Each new level is taught <strong>lesson first</strong>, then worked examples, then practice on three rungs (Easy, Medium, Tricky) with a hint and a second try after a miss. Our <a href="{{ route('how-we-teach') }}"><strong>How we teach</strong></a> page walks through every step.</div>
                </details>
                <details class="ui-acc">
                    <summary>Is this based on research?</summary>
                    <div>Yes. We reviewed the studies and what schools and apps in the US, UK and Asia actually do, and kept what the evidence supports. Step-by-step hints come close to a human tutor (<a href="https://eric.ed.gov/?id=EJ946764">VanLehn, 2011</a>); for primary-age children, teaching first beats struggling first (<a href="https://www.x-mol.com/paper/1406031499744456704">Sinha &amp; Kapur, 2021</a>); practice spaced over days and mixed across topics beats cramming one topic (<a href="https://ies.ed.gov/ncee/wwc/Study/88770">Rohrer et al., 2020</a>); and about a third of children get stuck in a way that more of the same practice doesn't fix (<a href="https://files.eric.ed.gov/fulltext/ED594575.pdf">Beck &amp; Gong, 2013</a>). Each step on our <a href="{{ route('how-we-teach') }}">How we teach</a> page links to its source.</div>
                </details>
                <details class="ui-acc">
                    <summary>Why a short daily mission instead of long sessions?</summary>
                    <div>Short, regular practice spread over days is remembered far better than long sessions, and mixing old topics with new ones helps children pick the right method in the exam. A mission that always ends also keeps screen time sensible. Children who want more get a bonus round.</div>
                </details>
                <details class="ui-acc">
                    <summary>What happens when my child gets stuck?</summary>
                    <div>We cap the struggle and change the approach instead of repeating it. The first time, Smooth re-teaches the exact rule. If they get stuck again, the level rests until tomorrow and reopens with a warm-up on the skill underneath it and the worked examples. If it's still hard after that, <strong>you get a short note</strong> naming the level, what they're getting wrong, and a two-minute thing to try at home. Their teacher sees it too. Your child just carries on with other levels — nothing is ever marked "failed".</div>
                </details>
                <details class="ui-acc">
                    <summary>How do you know a topic is really learned?</summary>
                    <div>Twice. Three first-try right answers on the hardest rung marks a level <strong>Learned</strong>. Two days later it comes back as a three-question re-check with no hints — pass it and it's <strong>Mastered</strong>. Two weeks after that it returns once more as a quick review. Doing well with help on hand isn't the same as doing it alone, so the unaided re-check is what counts.</div>
                </details>
                <details class="ui-acc">
                    <summary>Why doesn't the AI just help straight away?</summary>
                    <div>Because unguarded AI help can make children do worse. In a large trial, students given plain ChatGPT scored higher in practice but <strong>17% lower on the exam</strong> (<a href="https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html">Bastani et al., 2025</a>). So our hints and worked examples come first and are written by people; Smooth's chat helps your child put a rule in their own words and never gives away a practice answer.</div>
                </details>
                <details class="ui-acc">
                    <summary>Have you looked at Alpha School and "2 Hour Learning"?</summary>
                    <div>Yes, closely. We kept what the evidence supports — short focused blocks, mastery before moving on, clear daily goals — and left out cameras, prizes tied to snacks or breaks, and big promises. Its "2x learning" claim is self-reported with no comparison group, and in its own data only about 4 in 10 students doubled their pace in both subjects (<a href="https://fortune.com/2026/11/14/alpha-school-ai-students-tuition-learning-goals">Fortune, 2026</a>).</div>
                </details>
                <details class="ui-acc">
                    <summary>What results should we expect?</summary>
                    <div>Honest ones. Good learning apps tested in large independent trials add a few months of extra progress over a school year, and the gains come from regular, active use. Together with a real teacher in our live classes, that steady practice is what SmoothSeas is built for. We measure your child against their own starting point, and we tell you plainly when a topic isn't moving.</div>
                </details>
            </div>
            <h2 class="faq-group">For parents</h2>
            <div>
                <details class="ui-acc">
                    <summary>How do I track progress?</summary>
                    <div>Two ways. A <strong>weekly report</strong> summarises what was conquered, what needed re-teaching, and whether the voyage is on pace — written plainly, no jargon. The <strong>Parent Portal</strong> gives you the same depth any day you want it, strand by strand. Progress is always honest — we would rather tell you a hard truth early than a comfortable lie late.</div>
                </details>
                <details class="ui-acc">
                    <summary>What happens when life happens — travel, illness, exams?</summary>
                    <div>Pause with one tap and resume the same way. Pausing <strong>freezes streaks</strong> so nothing is lost, and the plan re-paces itself around the gap — no guilt, and no impossible catch-up cliff waiting on the other side.</div>
                </details>
                <details class="ui-acc">
                    <summary>I worry about screen time.</summary>
                    <div>Healthy concern — we share it. The daily plan is <strong>bounded by design</strong>: it has a clear finish line each day, so sessions end. There are no feeds, no ads, no infinite-scroll traps — the fun is in the learning itself, and the voyage map celebrates <em>finishing</em>, not staying glued.</div>
                </details>
                <details class="ui-acc">
                    <summary>Can both parents (or a grandparent) be involved?</summary>
                    <div>The parent account and the Parent Portal are the family hub today. Read-only access for a second guardian (so both parents, or a grandparent, can follow along) is on our near-term roadmap.</div>
                </details>
            </div>
            <h2 class="faq-group">Money, tech &amp; safety</h2>
            <div>
                <details class="ui-acc">
                    <summary>How much does it cost?</summary>
                    <div><strong>${{ config('classes.groups.foundation.price') }} TTD per month</strong> for Standards 3 &amp; 4, and <strong>${{ config('classes.groups.accelerated.price') }} TTD per month</strong> for the Standard 5 accelerated class — everything included: <strong>3 live classes a week</strong> with a real teacher, the smart daily tutor app with unlimited practice, all three SEA subjects, free past-paper booklets, weekly reports and the Parent Portal. No hidden fees.</div>
                </details>
                <details class="ui-acc">
                    <summary>Can we see if it fits before we pay?</summary>
                    <div>Yes — create your account and your child can start straight away; our team then sets up your monthly billing with you. Prefer to talk first? Every family can book a <strong>free placement call</strong>: we find out where your child stands and walk you through their plan. Fees are <strong>not refundable</strong> once a month has started, so ask us anything first.</div>
                </details>
                <details class="ui-acc">
                    <summary>What equipment do we need?</summary>
                    <div>The <strong>Zoom app</strong> for live classes, and SmoothSeas on a phone, tablet or computer. Best: Zoom on a laptop or TV and SmoothSeas on a phone, so your child can answer the class quizzes without leaving the video. One device works too, but the video pauses while they answer. The <strong>SmoothSeas Parent</strong> and <strong>SmoothSeas Kids</strong> apps are available for Android now, and coming soon to the App Store; on iPhone and iPad, use the website in Safari and add it to your home screen meanwhile (children sign in at <strong>{{ parse_url(url('/'), PHP_URL_HOST) }}/go</strong>). <a href="{{ url('/') }}#get-the-app">Get the apps</a>.</div>
                </details>
                <details class="ui-acc">
                    <summary>Is my child safe on the platform — and what about the AI?</summary>
                    <div>Accounts are private and role-separated: your child sees only their own voyage, and their data is <strong>never sold or shared</strong>. Smooth's brain is an AI companion, and it is governed: strict per-child usage and spend caps, conversations logged and monitored, and any concerning message is flagged for human review. On our side of the screen, a person is always responsible.</div>
                </details>
            </div>

            <div class="ui-card still">
                <h3>Still have a question?</h3>
                <p>Fifteen minutes with us beats an hour of scrolling. Ask anything — we will give you the same straight answers you just read.</p>
                <div class="ui-actions"><a class="ui-btn ui-btn--line" href="{{ route('book.call') }}">Book a free 15-minute call</a></div>
            </div>
        </div>
    </section>
@endsection
