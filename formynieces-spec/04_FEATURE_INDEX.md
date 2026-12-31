# 04 — Feature Index & Coverage Matrix

## 1. Feature files by priority

| Feature file | Default tag | Scenario-level overrides | Actor(s) |
|---|---|---|---|
| `guardian_onboarding.feature` | @mvp | phone verify @v1.1 · second guardian @roadmap | guardian |
| `diagnostic.feature` | @mvp | retake @v1.1 | student, system |
| `roadmap_reveal.feature` | @mvp | reveal animation @roadmap | student, system |
| `adventure_map.feature` | @mvp | revision mode @roadmap | student |
| `student_home.feature` | @mvp | — | student |
| `mobile_child_app.feature` | @retired | (retired 2026-12-10, never built: the Kids app ships as the Capacitor shell; covered by native_app and friction) two-week Flutter MVP: Today, short practice, feedback, streak/voyage habit, child-safe navigation | student |
| `mobile_parent_app.feature` | @retired | (retired 2026-12-10, never built: the Parent app ships as the Capacitor shell; covered by native_app, friction and push_notifications) two-week Flutter MVP: child cards, overview, weak topics, readiness, writing summary, notifications | guardian |
| `voyage_companion.feature` | @v1.1 | AI voice @roadmap | student |
| `smooth_guide.feature` | @mvp | — (SG-01…05 + TP-01 first-time tips) | student |
| `celebrations.feature` | @mvp | maintenance ack @v1.1 | student |
| `learning_loop.feature` | @mvp | mastery decay @v1.1 | student |
| `lesson.feature` | @mvp | — (LE-01…10 all built: interactive lesson, gated sequence, authoring engine, 4 interaction types) | student, admin |
| `lesson_bank.feature` | @mvp | — (LB-01…05 all built: bulk JSON import/export, seeder, import guide + template, and a Claude-Code creation guide) | admin, system |
| `daily_reading.feature` | @mvp | — | student, admin, system |
| `daily_vocabulary.feature` | @mvp | — | student, system |
| `ai_governance.feature` | @mvp | — | system, student, admin |
| `weekly_targets.feature` | @mvp | pause/resume @v1.1 | system |
| `writing_track.feature` | @mvp | trend view, guardian view @v1.1 · now M/W/F cadence + Captain's Brief entry & map gate (WR-06/07) | student, system |
| `guardian_dashboard.feature` | @mvp | digest @v1.1 | guardian |
| `landing_page.feature` | @mvp | — (LP-01…13 built: parent-pain hero with an auto-rotating jumbotron + Smooth, the eight pillars, how-it-works, gender-neutral copy, $200/month pricing with the two written guarantees, honest coming-soon marking for the school journal) | guardian, public |
| `about_page.feature` | @mvp | — (AB-01…04 built: origin story, four beliefs, why-a-turtle, funnels to the call) | guardian, public |
| `faq_page.feature` | @mvp | — (FQ-01…05 built: programme / child-experience / parent / money-safety questions, funnels to the call) | guardian, public |
| `how_we_teach.feature` | @mvp | — (HT-01…03: public methodology page — the learning loop step by step with the research behind each choice; linked from footer, FAQ, sitemap) | guardian, public |
| `daily_missions.feature` | @mvp | learning_loop, captains_orders (DM-01…05: "Sail the map" opens one short daily mission — due re-check, today's level, 2-question exam mix from learned levels; always ends, then an optional bonus round) | student |
| `honest_measurement.feature` | @mvp | daily_missions, guardian_dashboard (HM-01…03: exam-mix accuracy vs her own start on the parent dashboard; admin "Loop results" leads with the share not progressing) | guardian, admin |
| `contact_us.feature` | @mvp | — (CU-01…03 built: form → `contact_messages`, validation, admin inbox with mark-handled) | guardian, public, admin |
| `parent_onboarding_call.feature` | @mvp | — (OC-01…05 built: weekday-evening + Saturday windows in TT time, live availability, no double-booking, admin calendar with statuses) | guardian, public, admin |
| `live_chat.feature` | @mvp | — (LC-01…06 built: proactive Smooth popup for guests, scripted bot qualification, Slack + email notify, WhatsApp/book-call handoffs, admin Chats inbox with transcript) | guardian, public, admin |
| `school_journal.feature` | @mvp | — (SJ-01…13 built: uploads from student or guardian into one journal, nova-lite vision OCR with fallback chain, low-confidence flags + guardian confirm/correct, term timeline + trend, corroborating/weak signals gently steering the daily plan, labelled weekly-summary section, child layer mark-free; per-question breakdown aligned to syllabus topics via TopicMatcher, clipped question+solution images (GD-optional, box fallback), AI reasoning notes honest-layer only) | student, guardian, system |
| `motivation_layer.feature` | @mvp | — | student |
| `captains_orders.feature` | @mvp | — | student, system |
| `ship_log.feature` | @mvp | — | student |
| `streak_economy.feature` | @mvp | XP-bought rewards @roadmap | student, system |
| `cosmetic_rewards.feature` | @mvp | Smooth's Chest marketplace: Doubloons earned by mastery (not grind), spent on outfits/ship/island cosmetics; Captain's rank; achievement-gated, purely visual, no real money / loot boxes, out of the honest layer (CR-01…10) | student |
| `seo.feature` | @mvp | technical/on-page SEO: per-page titles+meta, canonical, OG/Twitter, JSON-LD, sitemap.xml, robots (SEO-01…05); strategy in SEO_STRATEGY.md | system |
| `blog.feature` | @mvp | public blog/resources: markdown articles (database/data/blog) seeded to an articles table, category filter, per-article SEO + Article JSON-LD, future-dated drafts hidden, in sitemap (BLOG-01…05) | system |
| `exam_readiness.feature` | @retired | (retired 2026-12-10, never built: replaced by exam_drills and the gradebook) — | student |
| `admin_content.feature` | mixed | modules @mvp · anchors, monitor @v1.1 | admin |
| `question_bank.feature` | @v1.1 | — | admin |
| `past_paper_bank.feature` | @roadmap | PP-01/04/09/11/13/14/15/16/19/22-25 slices built: approved composition, portable JSON export/backup, deterministic arithmetic variants held for QC, printable PDF, traceable code, upload storage, OCR handoff with confidence review, guardian confirmation, deterministic grading, topic snapshots and practice trends. Full document OCR and richer learning signals remain next. | guardian, student, admin, system |
| `sea_past_paper_simulator.feature` | @mvp | 20 real SEA Math papers × 16 versions (14,768) imported from the AntigravityPastPapers repo with its own HTML; MOE objectives → modules; timed exam simulator, drills by topic/objective, guided step-by-step solutions, exam-grade mastery check + maintenance, guardian/admin progress (PB-01…25) | student, guardian, admin, system |
| `sea_objective_review.feature` | @mvp | Real-question review on top of the SEA bank: a question is ready only when every MOE objective it tests is covered by a conquered level; an adaptive per-objective review schedule (Leitner 3/7/21/45 days, speed-aware, survived-gap, capped at 15% of days to SEA) REPLACES the 14-day review; misses blame every objective, two in a row lapse the level; one interleaved picker feeds the mission's real questions and a timed weekly mixed tide (RQ-01…17) | student, system |
| `writing_bank.feature` | @v1.1 | import/populate @v1.1 (WB-01/02 built) · serving, grading deferred (WB-03/04) | admin, student |
| `essay_word_bank.feature` | @retired | (retired 2026-12-10, never built: daily writing is AI-marked from writing_bank prompts) curated, syllabus-aligned essay + word banks (EW-01…05) — durable successor to the LLM-carried reading pool | admin, system |
| `progression.feature` | @retired | (retired 2026-12-10, never built: XP is motivation only; crews_and_xp weekly boards (XP-10…13) replace leagues and multipliers) XP, multipliers, weekly leagues | student |
| `focus_timer.feature` | @retired | (retired 2026-12-10, never built: the guided-time cap and class times already pace the day) optional Pomodoro blocks | student |
| `app_tour.feature` | @retired | — (TR-01…10: cross-page tour and welcome; retired 2026-12-11, replaced by TP-01 tips) | student |
| `guardian_account.feature` | @mvp | — (GA-01…06: details, password, billing) | guardian |
| `guardian_family.feature` | @mvp | — (GF-01…07: add/manage children) | guardian |
| `parent_home.feature` | @mvp | — (PH-01…07: parent app redesign: four tabs, child chips, one report for every number, honest new-child state, Settings with learning controls) | guardian |
| `parent_onboarding_wizard.feature` | @guardian | PW-01…10: parent wizard after sign-up (name, relationship, child + Standard required; goals/worries/rhythm/updates optional), resume, Finish setup, catch-up for existing parents | guardian |
| `parent_home_redesign.feature` | @guardian | PU-01…12: Voyage-styled Home/Progress/Family, Needs you + bottom sheets, word budgets, personalisation, AI tags, notification routing, pace one-story parity, pennant contrast | guardian |
| `parent_notifications.feature` | @mvp | — (PD-01/02: end-of-day and gone-inactive summary; renumbered from PN-01/02 to end a clash with push) | guardian |
| `push_notifications.feature` | @mvp | — (PN-01…08: self-hosted APNs/FCM push, token pruning) | guardian, student, system |
| `local_reminders.feature` | @mvp | — (LR-01…08: on-device reminders for the day's voyage) | student |
| `in_app_help.feature` | @mvp | — (HC-01…05: help request from anywhere) | student, guardian |
| `student_activity_log.feature` | @mvp | — (AL-01…03: one child's journey for admin) | admin |
| `persona_agent.feature` | @mvp | — (PA-01…06: nightly stand-in users walk the app) | system |
| `live_classes.feature` | @classes | CL-01…20 (one scenario @roadmap) | teacher, student, guardian |
| `zoom_class.feature` | @classes | ZM-01…11: Zoom meeting inside the app (Meeting SDK) + activity panel | teacher, student |
| `island_progress_ring.feature` | @student | IR-01…05: earned-progress ring, gold pennant and polish wave on overworld islands | student |
| `pace_tailored_briefing.feature` | @guardian @student | PC-01…17: pace calculator — needed vs actual pace, tailored weekly cap, guardian-only pace-gap flag | guardian, student, system |
| `sea_sprint.feature` | @guardian @student | SS-01…15 (SS-14: 3-month sprint closes once the 1-month window opens): SEA Sprint plan modes (3-month / 1-month), yield × weakness ranking, sprint route, readiness forecast | guardian, student |
| `admin_teacher_pacing.feature` | @admin @classes | AP-01…03 + CV-01…03: pacing knobs, cap report and Student plans roster (admin); Voyage & plan controls in the Gradebook (teacher) | admin, teacher |
| `admin_portal.feature` | @admin @classes | TD-01…10: teacher-first admin portal — SmoothSeas theme (dark mode, Smooth login), sidebar grouped by job with badges, "Today" dashboard (greeting + next class, needs you, class snapshot, week's minutes), Gradebook student cards at 390px, phone-friendly tables with honest empty states, phone-first Live class | admin, teacher |
| `homework.feature` | @classes | HW-01…12 (one scenario @roadmap) | teacher, student, guardian |
| `class_plans.feature` | @classes | CP-01…08: class plans, study loop, one to-do list | teacher, student, guardian |
| `exam_drills.feature` | @classes | ED-01…04: fortnightly drills + gradebook | teacher, student, guardian |
| `crews_and_xp.feature` | @classes | CW-01…05 crews + moderated chat (renumbered from CR-01…05, which belong to cosmetic_rewards) · XP-10…13 weekly boards · TC-01 treasure chest per reward | teacher, student, guardian |
| `native_app.feature` | @mobile | NA-01…10: Kids and Parent apps behave like apps | student, guardian |
| `friction.feature` | @mobile | FR-01…14: low-friction sign-up, return, notifications | student, guardian |
| `onboarding_wizard.feature` | @onboarding | WZ-01…10: guided profile wizard (built: OnboardingWizard service on the guardian dashboard; WZ-05/08/10 untested) | guardian |
| `guided_user_testing.feature` | @tooling | UT-01…10: guided test-drive for non-technical testers | admin, tester |
| `quality_observability.feature` | @retired | (retired 2026-12-10, never built: covered by the staging mirror, the QA report inbox and ai_governance) QC-01…09: quality control and observability | system |
| `content_audit.feature` | @retired | (retired 2026-12-10, never built: the admin Content Audit page stays; these scenarios are not planned) CA-01…06: what to bank before AI improvises | admin, system |
| `content_feedback.feature` | @retired | (retired 2026-12-10, never built: no owner to act on reactions; in_app_help covers problems) CF-01…06: light reactions on content | student, guardian |
| `lead_capture.feature` | @roadmap | LG-01…14: free SEA Mock + placement report | guardian |
| `pace_rebate.feature` | @retired | (retired 2026-12-10, never built: billing is manual; no subscription rebate planned) PR-01…07: on-pace subscription rebate | guardian |
| `free_tier.feature` | @retired | FP-01…17: free plan (retired; flag-gated code remains) | student, guardian |

> Tags like `@classes`, `@mobile`, `@onboarding`, `@tooling` and `@ops` carry no tier, so `specs:trace --mvp` counts them as MVP.

**Run the MVP suite:** `--tags @mvp` (Behat) or filter by group `mvp` (Pest).

## 2. Coverage against the eight scenarios

| Household scenario | Covered by | Earliest phase |
|---|---|---|
| S1 On-track | guardian_dashboard | MVP |
| S2 Behind, recoverable | adventure_map, weekly_targets | MVP |
| S3 Significantly behind | weekly_targets, guardian_dashboard | MVP |
| S4 Late joiner | roadmap_reveal | MVP |
| S5 Ahead but uneven | adventure_map (+ agent routing in weekly_targets) | MVP |
| S6 Disrupted | weekly_targets (pause), motivation_layer (freeze) | v1.1 |
| S7 Guardian disengaged | guardian_dashboard (digest) | v1.1 |
| S8 Conflicted household | guardian_onboarding (second guardian) | Roadmap |

## 3. Tooling recommendation

Use **Pest** with a thin Gherkin-style describe/it naming convention mirroring these files, or **Behat** if you want the `.feature` files executed verbatim. Given the Laravel 11/Filament 4 stack and solo velocity, Pest is the pragmatic choice: keep `.feature` files as the spec of record, and name Pest tests `it('rolls misses forward with a cap', ...)` 1:1 with scenario titles so traceability survives without a Gherkin runner.

Only behaviour with consequences gets a scenario (adaptive walk, propagation guard, rollover caps, two-layer separation). Plain CRUD does not — keep the spec maintenance-light.
