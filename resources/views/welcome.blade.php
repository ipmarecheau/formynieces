<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @php
        $homeUrl = auth()->check()
            ? (auth()->user()->isStudent() ? route('student.voyage') : route('dashboard'))
            : route('login');
        $seoTitle = "SmoothSeas — chart your child's 12-month voyage to SEA";
        $seoDesc = 'SEA prep for Standards 3–5, all in one place: live classes with a real teacher, a smart tutor app, and free past-paper booklets — a clear 12-month route to exam day for $500 TTD a month.';
        $seoImage = asset('reels/child-reel-poster.png');
        $canonical = url('/');
        // Build @-prefixed schema.org keys via a variable so Blade never sees a literal
        // "@context"/"@type" token (it would treat them as directives).
        $k = '@';
        $ld = [
            $k.'context' => 'https://schema.org',
            $k.'graph' => [
                [
                    $k.'type' => 'Organization',
                    $k.'id' => $canonical.'#organization',
                    'name' => 'SmoothSeas',
                    'url' => $canonical,
                    'logo' => asset('images/voyage/companion/smooth.webp'),
                    'description' => 'SEA exam preparation for Trinidad & Tobago primary-school children.',
                    'areaServed' => 'TT',
                    'email' => config('legal.contact_email'),
                ],
                [
                    $k.'type' => 'WebSite',
                    $k.'id' => $canonical.'#website',
                    'name' => 'SmoothSeas',
                    'url' => $canonical,
                    'publisher' => [$k.'id' => $canonical.'#organization'],
                    'inLanguage' => 'en',
                ],
                [
                    $k.'type' => 'EducationalOrganization',
                    'name' => 'SmoothSeas',
                    'url' => $canonical,
                    'description' => 'SEA (Secondary Entrance Assessment) preparation for Trinidad & Tobago primary-school children (Standards 3–5): live teacher-led classes in Mathematics, English Language Arts and Writing, supported by a smart tutor app.',
                    'areaServed' => 'TT',
                ],
            ],
        ];
    @endphp
    <title>{{ $seoTitle }}</title>
    <meta name="description" content="{{ $seoDesc }}">
    <link rel="canonical" href="{{ $canonical }}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="SmoothSeas">
    <meta property="og:title" content="{{ $seoTitle }}">
    <meta property="og:description" content="{{ $seoDesc }}">
    <meta property="og:url" content="{{ $canonical }}">
    <meta property="og:image" content="{{ $seoImage }}">
    <meta property="og:locale" content="en_TT">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $seoTitle }}">
    <meta name="twitter:description" content="{{ $seoDesc }}">
    <meta name="twitter:image" content="{{ $seoImage }}">
    <script type="application/ld+json">{!! json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
            --ink: #0c1f2c;
            --ink-soft: #3b5366;
            --ink-faint: #688094;
            --paper: #faf6ee;
            --paper-2: #ffffff;
            --paper-warm: #f3ece0;
            --line: #e4d9c5;
            --teal: #0d7d8c;
            --teal-deep: #074752;
            --teal-bright: #16a1b5;
            --teal-tint: #e3f3f5;
            --amber: #f5a600;
            --amber-soft: #ffbe2e;
            --amber-dark: #382500;
            --amber-tint: #fef3d6;
            --coral: #e0533c;
            --coral-tint: #fdeae6;
            --deep-1: #04242e;
            --deep-2: #084352;
            --deep-3: #0d6e7d;
            --radius-lg: 24px;
            --radius-md: 16px;
            --shadow-soft: 0 12px 32px -8px rgba(12, 31, 44, 0.07);
            --shadow-hover: 0 20px 40px -12px rgba(13, 125, 140, 0.16);
        }

        html { scroll-behavior: smooth; }
        body {
            background: var(--paper);
            color: var(--ink);
            font-family: 'Nunito', system-ui, -apple-system, sans-serif;
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
            overflow-x: hidden;
        }
        h1, h2, h3, h4 {
            font-family: 'Fredoka', 'Nunito', sans-serif;
            line-height: 1.12;
            letter-spacing: -0.015em;
        }
        a { color: inherit; text-decoration: none; }
        .wrap { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .narrow { max-width: 820px; }

        /* ── BUTTONS ── */
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            font-size: 16px;
            padding: 15px 28px;
            border-radius: 14px;
            border: 2px solid transparent;
            cursor: pointer;
            transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.2s, box-shadow 0.2s, border-color 0.2s;
            white-space: nowrap;
        }
        .btn-primary {
            background: linear-gradient(180deg, var(--amber-soft) 0%, var(--amber) 100%);
            color: var(--amber-dark);
            box-shadow: 0 10px 24px -4px rgba(245, 166, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.45);
        }
        .btn-primary:hover {
            background: var(--amber-soft);
            transform: translateY(-2px);
            box-shadow: 0 14px 30px -4px rgba(245, 166, 0, 0.6);
        }
        .btn-ghost {
            background: rgba(255, 255, 255, 0.08);
            color: #fff;
            border-color: rgba(255, 255, 255, 0.35);
            backdrop-filter: blur(8px);
        }
        .btn-ghost:hover {
            border-color: #fff;
            background: rgba(255, 255, 255, 0.16);
            transform: translateY(-2px);
        }
        .btn-teal {
            background: var(--teal);
            color: #fff;
            box-shadow: 0 10px 24px -4px rgba(13, 125, 140, 0.35);
        }
        .btn-teal:hover {
            background: var(--teal-deep);
            transform: translateY(-2px);
        }
        .btn-lg { font-size: 17px; padding: 17px 32px; }

        /* ── STICKY TOPBAR ── */
        .topbar {
            position: fixed;
            top: 0; left: 0; right: 0;
            z-index: 50;
            transition: background 0.25s ease, padding 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
            border-bottom: 1px solid transparent;
        }
        .topbar.scrolled {
            background: rgba(4, 36, 46, 0.88);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border-bottom-color: rgba(255, 255, 255, 0.1);
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18);
        }
        .topbar-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            padding: 16px 0;
        }
        .brand {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            font-family: 'Fredoka', sans-serif;
            font-weight: 700;
            font-size: 22px;
            color: #fff;
            letter-spacing: -0.02em;
        }
        .brand-logo-wrap {
            width: 42px; height: 42px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.22);
            display: grid;
            place-items: center;
            padding: 4px;
        }
        .brand img { width: 32px; height: 32px; object-fit: contain; }
        .nav-links {
            display: flex;
            align-items: center;
            gap: 26px;
            font-family: 'Fredoka', sans-serif;
            font-size: 15px;
            font-weight: 500;
            color: rgba(255, 255, 255, 0.82);
        }
        .nav-links a:hover { color: var(--amber-soft); }
        .entry-toggle {
            display: inline-flex;
            background: rgba(0, 0, 0, 0.25);
            border: 1px solid rgba(255, 255, 255, 0.22);
            border-radius: 999px;
            padding: 4px;
            gap: 4px;
        }
        .entry-toggle a {
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            font-size: 13px;
            color: rgba(255, 255, 255, 0.85);
            padding: 7px 16px;
            border-radius: 999px;
            transition: all 0.18s ease;
        }
        .entry-toggle a:hover { color: #fff; }
        .entry-toggle a.is-on {
            background: #fff;
            color: var(--deep-1);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        /* ── HERO ── */
        .hero {
            position: relative;
            background:
                radial-gradient(circle at 82% 18%, rgba(245, 166, 0, 0.22), transparent 42%),
                radial-gradient(circle at 18% 80%, rgba(22, 161, 181, 0.28), transparent 48%),
                linear-gradient(165deg, var(--deep-1) 0%, var(--deep-2) 52%, var(--deep-3) 100%);
            color: #fff;
            padding: clamp(120px, 14vw, 165px) 0 clamp(100px, 13vw, 145px);
            overflow: hidden;
        }
        /* Subtle nautical coordinate grid */
        .hero::after {
            content: "";
            position: absolute;
            inset: 0;
            background-image:
                linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
            background-size: 48px 48px;
            mask-image: radial-gradient(ellipse at center, black 35%, transparent 80%);
            -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 80%);
            pointer-events: none;
        }
        .hero-grid {
            position: relative;
            z-index: 2;
            display: grid;
            grid-template-columns: 1.08fr 0.92fr;
            gap: clamp(32px, 5vw, 56px);
            align-items: center;
        }
        .hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            font-size: 13px;
            letter-spacing: 0.03em;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.22);
            padding: 8px 16px;
            border-radius: 999px;
            margin-bottom: 22px;
            backdrop-filter: blur(6px);
        }
        .hero-badge .pulse {
            width: 8px; height: 8px;
            border-radius: 50%;
            background: var(--amber-soft);
            box-shadow: 0 0 0 4px rgba(245, 166, 0, 0.25);
        }
        .hero h1 {
            font-size: clamp(36px, 5.4vw, 60px);
            font-weight: 700;
            margin-bottom: 18px;
            line-height: 1.06;
        }
        .hero h1 .mark {
            color: var(--amber-soft);
            position: relative;
            display: inline-block;
        }
        .hero h1 .mark::after {
            content: "";
            position: absolute;
            left: 0; right: 0; bottom: 2px;
            height: 6px;
            background: rgba(245, 166, 0, 0.28);
            border-radius: 99px;
            z-index: -1;
        }
        .hero-lede {
            font-size: clamp(17px, 2.1vw, 20px);
            color: rgba(255, 255, 255, 0.86);
            max-width: 520px;
            margin-bottom: 26px;
            font-weight: 500;
        }
        .hero-meta-strip {
            display: inline-flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 14px;
            background: rgba(4, 36, 46, 0.55);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 16px;
            padding: 12px 20px;
            margin-bottom: 28px;
            backdrop-filter: blur(8px);
        }
        .hero-meta-strip .amt {
            font-family: 'Fredoka', sans-serif;
            font-weight: 700;
            font-size: 28px;
            color: var(--amber-soft);
            line-height: 1;
        }
        .hero-meta-strip .divider {
            width: 1px;
            height: 24px;
            background: rgba(255, 255, 255, 0.22);
        }
        .hero-meta-strip .per {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.88);
            line-height: 1.3;
        }
        .hero-meta-strip .per strong {
            display: block;
            color: #fff;
            font-weight: 700;
        }
        .hero-cta { display: flex; flex-wrap: wrap; gap: 14px; }
        .hero-sub {
            margin-top: 20px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 14px;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.72);
            font-weight: 600;
        }
        .hero-sub span {
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }
        .hero-sub svg { color: var(--amber-soft); flex: none; }

        /* ── UPGRADED CHART CARD ── */
        .chart-card {
            position: relative;
            background: linear-gradient(160deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%);
            border: 1px solid rgba(255, 255, 255, 0.22);
            border-radius: 26px;
            padding: 26px;
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            box-shadow: 0 28px 60px -15px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25);
        }
        .chart-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 14px;
            padding-bottom: 14px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .chart-title {
            display: flex;
            align-items: center;
            gap: 10px;
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            font-size: 15px;
            color: #fff;
        }
        .chart-pill {
            font-family: 'Fredoka', sans-serif;
            font-size: 12px;
            font-weight: 600;
            color: var(--amber-dark);
            background: var(--amber-soft);
            padding: 4px 12px;
            border-radius: 999px;
        }
        .chart-canvas {
            position: relative;
            background: rgba(4, 36, 46, 0.55);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 18px 14px 12px;
            overflow: hidden;
        }
        .chart-canvas svg { width: 100%; height: auto; display: block; overflow: visible; }
        .path-dash { stroke-dasharray: 7 9; animation: sail 20s linear infinite; }
        @keyframes sail { to { stroke-dashoffset: -320; } }
        .chart-legend {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin-top: 16px;
        }
        .legend-item {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 10px 12px;
        }
        .legend-item .lbl {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: rgba(255, 255, 255, 0.6);
            font-weight: 700;
        }
        .legend-item .val {
            font-family: 'Fredoka', sans-serif;
            font-size: 14px;
            font-weight: 600;
            color: #fff;
            margin-top: 2px;
        }

        /* Multi-layered wave divider */
        .waves {
            position: absolute;
            left: 0; right: 0; bottom: -1px;
            z-index: 3;
            line-height: 0;
            pointer-events: none;
        }
        .waves svg { width: 100%; height: clamp(50px, 7vw, 85px); display: block; }

        /* ── GENERIC BANDS ── */
        .band { padding: clamp(64px, 9vw, 104px) 0; position: relative; }
        .band.tint {
            background: var(--paper-2);
            border-top: 1px solid var(--line);
            border-bottom: 1px solid var(--line);
        }
        .section-head {
            text-align: center;
            max-width: 650px;
            margin: 0 auto clamp(40px, 6vw, 56px);
        }
        .eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            font-size: 13px;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: var(--teal);
            background: var(--teal-tint);
            border: 1px solid rgba(13, 125, 140, 0.2);
            padding: 6px 15px;
            border-radius: 999px;
            margin-bottom: 16px;
        }
        .section-head h2 {
            font-size: clamp(28px, 4.5vw, 44px);
            font-weight: 700;
            margin-bottom: 12px;
            color: var(--ink);
        }
        .section-head p {
            color: var(--ink-soft);
            font-size: clamp(16px, 2vw, 18px);
        }

        /* ── CONTRAST SECTION: SCATTERED VS CHARTED ── */
        .contrast-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            align-items: stretch;
        }
        .contrast-card {
            border-radius: var(--radius-lg);
            padding: clamp(26px, 4vw, 36px);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .contrast-card.old {
            background: var(--paper-warm);
            border: 1px dashed #cbbba0;
            color: var(--ink-soft);
        }
        .contrast-card.new {
            background: var(--paper-2);
            border: 2px solid var(--teal);
            box-shadow: var(--shadow-hover);
            position: relative;
        }
        .contrast-tag {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-family: 'Fredoka', sans-serif;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            padding: 5px 12px;
            border-radius: 999px;
            width: fit-content;
            margin-bottom: 16px;
        }
        .contrast-card.old .contrast-tag {
            background: var(--coral-tint);
            color: var(--coral);
        }
        .contrast-card.new .contrast-tag {
            background: var(--teal-tint);
            color: var(--teal-deep);
        }
        .contrast-card h3 {
            font-size: clamp(22px, 3vw, 27px);
            margin-bottom: 16px;
            color: var(--ink);
        }
        .contrast-list {
            list-style: none;
            display: grid;
            gap: 12px;
            font-size: 16px;
        }
        .contrast-list li {
            display: flex;
            align-items: flex-start;
            gap: 10px;
        }
        .contrast-list li svg { flex: none; margin-top: 3px; }

        /* ── THE CREW — THREE ROLES ── */
        .crew {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
        }
        .crew-card {
            background: var(--paper);
            border: 1px solid var(--line);
            border-radius: var(--radius-lg);
            padding: 34px 26px;
            position: relative;
            transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
            display: flex;
            flex-direction: column;
        }
        .crew-card:hover {
            transform: translateY(-6px);
            box-shadow: var(--shadow-hover);
            border-color: var(--teal);
        }
        .crew-card.captain {
            background: linear-gradient(180deg, #fffdf8 0%, var(--paper) 100%);
            border-top: 4px solid var(--amber);
        }
        .crew-card.ship {
            background: linear-gradient(180deg, #f7fcfd 0%, var(--paper) 100%);
            border-top: 4px solid var(--teal);
        }
        .crew-card.harbour {
            background: linear-gradient(180deg, #f9fbfd 0%, var(--paper) 100%);
            border-top: 4px solid var(--deep-2);
        }
        .crew-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20px;
        }
        .role-ico {
            width: 60px; height: 60px;
            border-radius: 18px;
            display: grid;
            place-items: center;
        }
        .crew-card.captain .role-ico { background: var(--amber-tint); color: #b87800; }
        .crew-card.ship .role-ico { background: var(--teal-tint); color: var(--teal); }
        .crew-card.harbour .role-ico { background: #e3ecf2; color: var(--deep-2); }
        .role-tag {
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            font-size: 12px;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            padding: 5px 12px;
            border-radius: 999px;
            background: var(--paper-2);
            border: 1px solid var(--line);
            color: var(--ink-soft);
        }
        .crew-card h3 { font-size: 23px; font-weight: 700; margin-bottom: 10px; }
        .crew-card p { color: var(--ink-soft); font-size: 15.5px; flex: 1; }
        .crew-highlight {
            margin-top: 20px;
            padding-top: 16px;
            border-top: 1px dashed var(--line);
            font-size: 13.5px;
            font-weight: 700;
            color: var(--ink);
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .crew-banner {
            margin-top: 32px;
            background: var(--deep-1);
            color: #fff;
            border-radius: 18px;
            padding: 18px 26px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
        }
        .crew-banner p {
            font-family: 'Fredoka', sans-serif;
            font-size: 19px;
            font-weight: 600;
        }
        .crew-banner p span { color: var(--amber-soft); }
        .crew-banner .pill {
            font-size: 13px;
            font-weight: 700;
            color: var(--teal-tint);
            background: rgba(255, 255, 255, 0.1);
            padding: 8px 14px;
            border-radius: 999px;
        }

        /* ── VOYAGE WAYPOINTS ── */
        .voyage {
            display: grid;
            gap: 0;
            max-width: 760px;
            margin: 0 auto;
        }
        .waypoint {
            display: grid;
            grid-template-columns: 56px 1fr;
            gap: 22px;
        }
        .wp-rail {
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        .wp-dot {
            width: 48px; height: 48px;
            border-radius: 16px;
            background: var(--teal);
            color: #fff;
            font-family: 'Fredoka', sans-serif;
            font-weight: 700;
            font-size: 19px;
            display: grid;
            place-items: center;
            flex: none;
            box-shadow: 0 8px 18px rgba(13, 125, 140, 0.28);
            border: 3px solid var(--paper);
        }
        .waypoint:last-child .wp-dot {
            background: var(--amber);
            color: var(--amber-dark);
            box-shadow: 0 8px 20px rgba(245, 166, 0, 0.4);
        }
        .wp-line {
            width: 3px;
            flex: 1;
            background: repeating-linear-gradient(to bottom, var(--teal) 0 8px, transparent 8px 16px);
            min-height: 28px;
            margin: 4px 0;
        }
        .waypoint:last-child .wp-line { display: none; }
        .wp-card {
            background: var(--paper-2);
            border: 1px solid var(--line);
            border-radius: 20px;
            padding: 22px 26px;
            margin-bottom: 22px;
            box-shadow: var(--shadow-soft);
            transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .wp-card:hover {
            border-color: var(--teal);
            transform: translateX(4px);
        }
        .wp-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 6px;
        }
        .wp-card .when {
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            font-size: 12.5px;
            color: var(--teal);
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .wp-card .badge {
            font-size: 12px;
            font-weight: 700;
            background: var(--amber-tint);
            color: #946000;
            padding: 3px 10px;
            border-radius: 999px;
        }
        .wp-card h3 { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
        .wp-card p { color: var(--ink-soft); font-size: 15.5px; }

        /* ── MANIFEST / BOARDING PASS BUNDLE ── */
        .boarding-pass {
            background: var(--paper);
            border: 2px solid var(--line);
            border-radius: 28px;
            overflow: hidden;
            box-shadow: var(--shadow-soft);
            display: grid;
            grid-template-columns: 1.35fr 0.65fr;
        }
        .pass-main {
            padding: clamp(28px, 4vw, 44px);
        }
        .manifest {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }
        .m-item {
            display: flex;
            gap: 14px;
            background: var(--paper-2);
            border: 1px solid var(--line);
            border-radius: 18px;
            padding: 20px;
            transition: border-color 0.2s;
        }
        .m-item:hover { border-color: var(--teal); }
        .m-ico {
            width: 46px; height: 46px;
            border-radius: 12px;
            background: var(--teal-tint);
            color: var(--teal);
            display: grid;
            place-items: center;
            flex: none;
        }
        .m-item h3 { font-size: 17px; font-weight: 700; margin-bottom: 4px; }
        .m-item p { color: var(--ink-soft); font-size: 14.5px; line-height: 1.45; }

        .pass-stub {
            background: linear-gradient(165deg, var(--deep-1) 0%, var(--deep-2) 100%);
            color: #fff;
            padding: clamp(28px, 4vw, 44px);
            border-left: 2px dashed rgba(255, 255, 255, 0.22);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
        }
        .stub-top .tag {
            display: inline-block;
            font-family: 'Fredoka', sans-serif;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: var(--amber-soft);
            background: rgba(245, 166, 0, 0.14);
            border: 1px solid rgba(245, 166, 0, 0.3);
            padding: 4px 12px;
            border-radius: 999px;
            margin-bottom: 14px;
        }
        .stub-price {
            font-family: 'Fredoka', sans-serif;
            font-size: clamp(38px, 4.5vw, 50px);
            font-weight: 700;
            line-height: 1;
            color: #fff;
        }
        .stub-price span {
            font-size: 16px;
            font-weight: 500;
            color: rgba(255, 255, 255, 0.72);
        }
        .stub-perks {
            list-style: none;
            margin: 22px 0 28px;
            display: grid;
            gap: 10px;
            font-size: 14.5px;
            color: rgba(255, 255, 255, 0.86);
        }
        .stub-perks li {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .stub-perks svg { color: var(--amber-soft); flex: none; }

        /* ── FINAL CTA ── */
        .final {
            position: relative;
            background:
                radial-gradient(circle at 85% 20%, rgba(245, 166, 0, 0.22), transparent 45%),
                linear-gradient(155deg, var(--deep-1) 0%, var(--deep-2) 55%, var(--deep-3) 100%);
            color: #fff;
            border-radius: 30px;
            text-align: center;
            padding: clamp(48px, 7vw, 76px) 28px;
            box-shadow: 0 26px 50px -12px rgba(4, 36, 46, 0.35);
            overflow: hidden;
        }
        .final h2 {
            font-size: clamp(30px, 4.8vw, 46px);
            font-weight: 700;
            margin-bottom: 14px;
        }
        .final p {
            color: rgba(255, 255, 255, 0.85);
            font-size: 18px;
            max-width: 520px;
            margin: 0 auto 30px;
        }
        .final-actions {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 14px;
        }
        .final .sub {
            margin-top: 20px;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.72);
            margin-bottom: 0;
        }
        .final .sub a {
            color: var(--amber-soft);
            font-weight: 700;
            text-decoration: underline;
            text-underline-offset: 3px;
        }

        /* ── FOOTER ── */
        footer.site {
            padding: 36px 0 44px;
            font-size: 14px;
            color: var(--ink-faint);
            border-top: 1px solid var(--line);
        }
        .footer-inner {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
        }
        .footer-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            font-family: 'Fredoka', sans-serif;
            font-weight: 600;
            color: var(--ink);
        }
        .footer-brand img { width: 26px; height: 26px; }
        .footer-links { display: flex; flex-wrap: wrap; gap: 22px; font-weight: 600; }
        .footer-links a { color: var(--ink-soft); transition: color 0.16s; }
        .footer-links a:hover { color: var(--teal); }

        /* ── REVEAL ANIMATION ── */
        [data-reveal] {
            opacity: 0;
            transform: translateY(18px);
            transition: opacity 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        [data-reveal].in { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) {
            [data-reveal] { opacity: 1; transform: none; }
            .path-dash { animation: none; }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 920px) {
            .hero-grid { grid-template-columns: 1fr; }
            .nav-links { display: none; }
            .contrast-grid { grid-template-columns: 1fr; }
            .crew { grid-template-columns: 1fr; }
            .boarding-pass { grid-template-columns: 1fr; }
            .pass-stub { border-left: none; border-top: 2px dashed rgba(255, 255, 255, 0.22); }
        }
        @media (max-width: 600px) {
            .manifest { grid-template-columns: 1fr; }
            .chart-legend { grid-template-columns: 1fr; }
            .waypoint { grid-template-columns: 42px 1fr; gap: 14px; }
            .wp-dot { width: 40px; height: 40px; font-size: 16px; border-radius: 12px; }
        }
    </style>
</head>
<body>

<!-- ══ STICKY TOPBAR (shared across the whole site) ══ -->
@include('partials.site-nav')

<!-- ══ HERO ══ -->
<section class="hero">
    <div class="wrap hero-grid">
        <div class="hero-lead in" data-reveal="">
            <span class="hero-badge">
                <span class="pulse" aria-hidden="true"></span>
                🇹🇹 Trinidad &amp; Tobago SEA Prep · Standards 3, 4 &amp; 5
            </span>
            <h1>Chart your child's <span class="mark">12-month voyage</span> to SEA.</h1>
            <p class="hero-lede">Live classes with a real teacher, a smart daily tutor app, and every past-paper booklet — one clear, guided route from where they stand today to exam day.</p>

            <div class="hero-meta-strip">
                <span class="amt">$500 TTD</span>
                <span class="divider" aria-hidden="true"></span>
                <span class="per">
                    <strong>Per month · All 3 subjects included</strong>
                    Mathematics, ELA &amp; Creative Writing
                </span>
            </div>

            <div class="hero-cta">
                @auth
                    <a class="btn btn-primary btn-lg" href="{{ $homeUrl }}">Go to your dashboard →</a>
                @else
                    <a class="btn btn-primary btn-lg" href="{{ route('book.call') }}">
                        Book a free placement call
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </a>
                    <a class="btn btn-ghost btn-lg" href="{{ route('register') }}">Reserve a place</a>
                @endauth
            </div>

            <div class="hero-sub">
                <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    3 live classes weekly
                </span>
                <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    Accelerated track for Standard 5
                </span>
            </div>
        </div>

        <!-- Upgraded Interactive Chart Card -->
        <div class="chart-card in" data-reveal="">
            <div class="chart-top">
                <div class="chart-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffbe2e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                    Your Child's 12-Month SEA Route
                </div>
                <span class="chart-pill">Live + Adaptive</span>
            </div>

            <div class="chart-canvas">
                <svg viewBox="0 0 420 210" fill="none" aria-hidden="true">
                    <defs>
                        <linearGradient id="routeGlow" x1="0" y1="1" x2="1" y2="0">
                            <stop offset="0%" stop-color="#ffbe2e" stop-opacity="0.35"/>
                            <stop offset="100%" stop-color="#16a1b5" stop-opacity="0.05"/>
                        </linearGradient>
                    </defs>
                    <!-- Soft elevation fill under path -->
                    <path d="M26,165 C95,165 110,95 175,95 S275,125 325,70 L392,36 L392,195 L26,195 Z" fill="url(#routeGlow)"/>

                    <!-- Animated dashed route line -->
                    <path class="path-dash" d="M26,165 C95,165 110,95 175,95 S275,125 325,70 L392,36" stroke="#ffbe2e" stroke-width="3.5" stroke-linecap="round"/>

                    <!-- Waypoint 1: Start -->
                    <circle cx="26" cy="165" r="9" fill="#ffbe2e" fill-opacity="0.25"/>
                    <circle cx="26" cy="165" r="5" fill="#ffbe2e"/>

                    <!-- Waypoint 2: Foundations -->
                    <circle cx="175" cy="95" r="10" fill="#ffffff" fill-opacity="0.16"/>
                    <circle cx="175" cy="95" r="5.5" fill="#ffffff"/>
                    <rect x="128" y="56" width="94" height="24" rx="6" fill="rgba(4,36,46,0.85)" stroke="rgba(255,255,255,0.2)"/>
                    <text x="175" y="72" text-anchor="middle" fill="#fff" font-family="Fredoka, sans-serif" font-size="11" font-weight="600">Topic Mastery</text>

                    <!-- Waypoint 3: Past Papers -->
                    <circle cx="325" cy="70" r="10" fill="#ffffff" fill-opacity="0.16"/>
                    <circle cx="325" cy="70" r="5.5" fill="#ffffff"/>
                    <rect x="273" y="84" width="104" height="24" rx="6" fill="rgba(4,36,46,0.85)" stroke="rgba(255,255,255,0.2)"/>
                    <text x="325" y="100" text-anchor="middle" fill="#fff" font-family="Fredoka, sans-serif" font-size="11" font-weight="600">Past-Paper Drills</text>

                    <!-- Flag at SEA Day -->
                    <g transform="translate(384, 12)">
                        <circle cx="8" cy="24" r="6" fill="#ffbe2e"/>
                        <rect x="7" y="2" width="2.5" height="22" fill="#fff"/>
                        <path d="M9.5,2 L25,7.5 L9.5,13 Z" fill="#ffbe2e"/>
                    </g>

                    <!-- Mascot Companion -->
                    <image href="{{ asset('images/voyage/companion/smooth.webp') }}" x="8" y="122" width="38" height="38"/>
                </svg>
            </div>

            <div class="chart-legend">
                <div class="legend-item">
                    <div class="lbl">Start Point</div>
                    <div class="val">1-on-1 Placement</div>
                </div>
                <div class="legend-item">
                    <div class="lbl">Weekly Rhythm</div>
                    <div class="val">3 Classes + Daily App</div>
                </div>
                <div class="legend-item">
                    <div class="lbl">Destination</div>
                    <div class="val" style="color: var(--amber-soft);">SEA Exam Ready ⚑</div>
                </div>
            </div>
        </div>
    </div>

    <div class="waves" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,35 C320,85 620,-10 960,40 C1200,75 1350,20 1440,35 L1440,80 L0,80 Z" fill="rgba(250, 246, 238, 0.35)"></path>
            <path d="M0,50 C260,90 520,10 840,45 C1120,75 1300,30 1440,55 L1440,80 L0,80 Z" fill="#faf6ee"></path>
        </svg>
    </div>
</section>

<!-- ══ THE PROBLEM VS SOLUTION ══ -->
<section class="band">
    <div class="wrap narrow">
        <div class="section-head in" data-reveal="">
            <span class="eyebrow">Why parents switch to SmoothSeas</span>
            <h2>Stop juggling scattered SEA prep.</h2>
            <p>When lessons, practice apps, and past papers don't talk to each other, weak topics slip through the cracks.</p>
        </div>

        <div class="contrast-grid">
            <div class="contrast-card old in" data-reveal="">
                <div>
                    <span class="contrast-tag">The Usual Scramble</span>
                    <h3>Disconnected &amp; exhausting</h3>
                    <ul class="contrast-list">
                        <li>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e0533c" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            <span>Extra lessons in one place with zero visibility into daily homework.</span>
                        </li>
                        <li>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e0533c" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            <span>Generic quiz apps that test kids without re-teaching what they got wrong.</span>
                        </li>
                        <li>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e0533c" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            <span>Stacks of past-paper booklets piling up on the dining table unmarked.</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="contrast-card new in" data-reveal="">
                <div>
                    <span class="contrast-tag">The SmoothSeas Way</span>
                    <h3>One coordinated 12-month voyage</h3>
                    <ul class="contrast-list">
                        <li>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d7d8c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            <span><strong>Live teacher leads the week:</strong> 3 classes covering Math, ELA, and Writing.</span>
                        </li>
                        <li>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d7d8c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            <span><strong>Smart app bridges the days:</strong> Spots weak areas between classes and re-teaches them.</span>
                        </li>
                        <li>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d7d8c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            <span><strong>Parents see the exact compass:</strong> Weekly readiness reports and graded writing.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ══ THE CREW ══ -->
<section class="band tint" id="the-crew">
    <div class="wrap">
        <div class="section-head in" data-reveal="">
            <span class="eyebrow">Your child never sails alone</span>
            <h2>Meet the crew</h2>
            <p>Three working together in lockstep — with a real teacher always at the helm.</p>
        </div>

        <div class="crew">
            <!-- Captain -->
            <div class="crew-card captain in" data-reveal="">
                <div class="crew-head">
                    <div class="role-ico" aria-hidden="true">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    </div>
                    <span class="role-tag">The Captain</span>
                </div>
                <h3>A real SEA teacher</h3>
                <p>Runs 3 live classes a week, personally grades every piece of creative writing, and sets your child's next milestone. The human in the loop — always.</p>
                <div class="crew-highlight">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f5a600" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    Small, interactive online classes
                </div>
            </div>

            <!-- Ship -->
            <div class="crew-card ship in" data-reveal="">
                <div class="crew-head">
                    <div class="role-ico" aria-hidden="true">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                    </div>
                    <span class="role-tag">The Ship</span>
                </div>
                <h3>The smart tutor app</h3>
                <p>Carries your child between classes — bite-sized daily practice that detects tricky topics and re-teaches them step-by-step, so no day is wasted.</p>
                <div class="crew-highlight">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0d7d8c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                    Adapts automatically to every answer
                </div>
            </div>

            <!-- Harbour -->
            <div class="crew-card harbour in" data-reveal="">
                <div class="crew-head">
                    <div class="role-ico" aria-hidden="true">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <span class="role-tag">The Harbour</span>
                </div>
                <h3>You (The Parent)</h3>
                <p>See exactly how exam-ready your child is at a glance — clear weekly progress updates and direct teacher feedback without having to nag or guess.</p>
                <div class="crew-highlight">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#084352" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    Weekly readiness &amp; score tracking
                </div>
            </div>
        </div>

        <div class="crew-banner in" data-reveal="">
            <p>The app assists. <span>The teacher teaches.</span></p>
            <span class="pill">Human-led · Technology-supported</span>
        </div>
    </div>
</section>

<!-- ══ THE VOYAGE ══ -->
<section class="band" id="the-voyage">
    <div class="wrap">
        <div class="section-head in" data-reveal="">
            <span class="eyebrow">The route, charted</span>
            <h2>From today to SEA day</h2>
            <p>One straightforward path — designed to build calm confidence month by month.</p>
        </div>

        <div class="voyage">
            <div class="waypoint in" data-reveal="">
                <div class="wp-rail"><div class="wp-dot">1</div><div class="wp-line"></div></div>
                <div class="wp-card">
                    <div class="wp-meta">
                        <span class="when">Week 1 · Set Sail</span>
                        <span class="badge">Free Diagnostic</span>
                    </div>
                    <h3>A free call &amp; baseline placement</h3>
                    <p>We meet with you, identify exactly where your child stands across Math, ELA, and Writing, and place them on the right track for their Standard.</p>
                </div>
            </div>

            <div class="waypoint in" data-reveal="">
                <div class="wp-rail"><div class="wp-dot">2</div><div class="wp-line"></div></div>
                <div class="wp-card">
                    <div class="wp-meta">
                        <span class="when">Every Week · Sail On</span>
                        <span class="badge">Core Rhythm</span>
                    </div>
                    <h3>3 live classes + daily smart practice</h3>
                    <p>Interactive live sessions with their teacher cover the syllabus, while short 15-minute daily app missions lock in retention between classes.</p>
                </div>
            </div>

            <div class="waypoint in" data-reveal="">
                <div class="wp-rail"><div class="wp-dot">3</div><div class="wp-line"></div></div>
                <div class="wp-card">
                    <div class="wp-meta">
                        <span class="when">Ongoing · Check the Compass</span>
                        <span class="badge">Parent Dashboard</span>
                    </div>
                    <h3>Weekly feedback you can actually see</h3>
                    <p>The teacher marks written compositions and monitors app accuracy; you get clear updates showing which topics are mastered and what's next.</p>
                </div>
            </div>

            <div class="waypoint in" data-reveal="">
                <div class="wp-rail"><div class="wp-dot">⚑</div></div>
                <div class="wp-card">
                    <div class="wp-meta">
                        <span class="when">Month 12 · Landfall</span>
                        <span class="badge">Exam Day</span>
                    </div>
                    <h3>Calm, rehearsed, and SEA-ready</h3>
                    <p>Every syllabus objective covered and timed past papers thoroughly rehearsed — with a dedicated accelerated route for Standard 5 students.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ══ WHAT'S ABOARD (BOARDING PASS) ══ -->
<section class="band tint" id="whats-aboard">
    <div class="wrap">
        <div class="section-head in" data-reveal="">
            <span class="eyebrow">Simple, transparent tuition</span>
            <h2>Everything aboard in one plan</h2>
            <p>No hidden add-ons, no confusing tiers. One monthly price covers the entire crew and curriculum.</p>
        </div>

        <div class="boarding-pass in" data-reveal="">
            <div class="pass-main">
                <div class="manifest">
                    <div class="m-item">
                        <div class="m-ico" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        </div>
                        <div>
                            <h3>3 live classes a week</h3>
                            <p>Small online classes with a dedicated SEA teacher covering Math, ELA, and Writing.</p>
                        </div>
                    </div>

                    <div class="m-item">
                        <div class="m-ico" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                        </div>
                        <div>
                            <h3>Smart tutor app</h3>
                            <p>24/7 adaptive daily practice that automatically re-teaches whatever your child misses.</p>
                        </div>
                    </div>

                    <div class="m-item">
                        <div class="m-ico" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                        </div>
                        <div>
                            <h3>Free past-paper booklets</h3>
                            <p>Full SEA past papers for timed exam-day simulation — included at no extra cost.</p>
                        </div>
                    </div>

                    <div class="m-item">
                        <div class="m-ico" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                        </div>
                        <div>
                            <h3>A path built for your child</h3>
                            <p>An individualized learning plan matched to their Standard and adjusted weekly.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="pass-stub">
                <div class="stub-top">
                    <span class="tag">All-Inclusive Pass</span>
                    <div class="stub-price">$500 TTD <span>/ month</span></div>
                    <ul class="stub-perks">
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            Standards 3, 4 &amp; 5 tracks
                        </li>
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            All 3 SEA subjects covered
                        </li>
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            Free placement call first
                        </li>
                    </ul>
                </div>
                @auth
                    <a class="btn btn-primary" style="width:100%;" href="{{ $homeUrl }}">Go to your dashboard →</a>
                @else
                    <a class="btn btn-primary" style="width:100%;" href="{{ route('book.call') }}">Book a free call →</a>
                @endauth
            </div>
        </div>
    </div>
</section>

<!-- ══ FINAL CTA ══ -->
<section class="band">
    <div class="wrap narrow">
        <div class="final in" data-reveal="">
            <h2>Set your child's course for SEA.</h2>
            @auth
                <p>Your child's voyage is already under way.</p>
                <div class="final-actions">
                    <a class="btn btn-primary btn-lg" href="{{ $homeUrl }}">Go to your dashboard →</a>
                </div>
            @else
                <p>Book a free 15-minute call and we'll chart exactly how the 12-month voyage works for your child's current Standard.</p>
                <div class="final-actions">
                    <a class="btn btn-primary btn-lg" href="{{ route('book.call') }}">Book a free call →</a>
                    <a class="btn btn-ghost btn-lg" href="{{ route('register') }}">Reserve a place</a>
                </div>
            @endauth
            <p class="sub">Children sign in through Student sign in, with the login their parent sets up after enrolment.</p>
            <p class="sub">Have questions first? <a href="{{ route('faq') }}">Read the Parent FAQ</a> or <a href="{{ route('contact') }}">message our team</a>.</p>
        </div>
    </div>
</section>

<!-- ══ FOOTER ══ -->
<footer class="site">
    <div class="wrap footer-inner">
        <div class="footer-brand">
            <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="26" height="26">
            <span>© {{ date('Y') }} SmoothSeas · Built with ❤️ in Trinidad &amp; Tobago</span>
        </div>
        <div class="footer-links">
            <a href="{{ route('about') }}">About</a>
            <a href="{{ route('faq') }}">FAQ</a>
            <a href="{{ route('contact') }}">Contact</a>
            <a href="{{ route('login') }}">Parent sign in</a>
            <a href="{{ route('student.login') }}">Student sign in</a>
        </div>
    </div>
</footer>

<script>
    (function () {
        // Sticky header glass transition
        var topbar = document.getElementById('topbar');
        function onScroll() {
            if (!topbar) { return; }
            if (window.scrollY > 24) {
                topbar.classList.add('scrolled');
            } else {
                topbar.classList.remove('scrolled');
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Scroll reveal animations
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('in'); });
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
    })();
</script>

@include('partials.chat-widget')

</body>
</html>
