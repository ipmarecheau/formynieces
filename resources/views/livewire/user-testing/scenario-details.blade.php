{{-- The body of one scenario card: status, who to be, the demo login, setup, steps, expected
     results and the raw spec. Shared by the web-preview and device layouts. --}}
@php
    $ledgerState = $current['ledger']['state'];
    $badge = $badges[$current['id']] ?? null;
    $personaLabel = ['child' => '🧒 a child', 'parent' => '👪 a parent', 'admin' => '🧑‍🏫 the admin / teacher', 'guest' => '🌐 a visitor (signed out)'][$current['persona']] ?? $current['persona'];
@endphp

<div class="ut-statusrow">
    <span class="ut-tag">{{ $current['id'] }}</span>
    <span class="ut-chip ledger-{{ $ledgerState }}">{{ $ledgerState === 'verified' ? '✓ ' : ($ledgerState === 'changed' ? '🔄 ' : '○ ') }}{{ $current['ledger']['label'] }}</span>
    @if ($badge)
        <span class="ut-chip drift-{{ $badge }}">{{ $badge === 'new' ? '✨ New scenario' : '✏️ Spec changed recently' }}</span>
    @endif
    @isset($current['deferred'])
        <span class="ut-chip">🗺️ On the roadmap — may not be built yet</span>
    @endisset
</div>

<h2 style="margin:10px 0 6px;">{{ $current['title'] }}</h2>
@isset($current['goal'])
    <p class="lead">{{ $current['goal'] }}</p>
@endisset

<div class="ut-login-box" data-testid="ut-logins">
    <div style="font-weight:800; margin-bottom:4px;">You are {{ $personaLabel }}</div>
    @if ($stateNote)
        <p class="ut-note-hint" style="margin:0 0 8px;">{{ $stateNote }}</p>
    @endif
    @if ($logins !== [])
        <p class="ut-note-hint" style="margin:0 0 6px;">
            The preview is already signed in{{ $current['persona'] === 'guest' ? ' as nobody' : '' }}. To sign in yourself (another browser, the app, or the admin login), use:
        </p>
        @foreach ($logins as $login)
            <div class="ut-cred"><span>{{ $login['label'] }}</span><code>{{ $login['username'] }}</code><code>{{ $login['password'] }}</code></div>
        @endforeach
    @endif
    <button type="button" class="ut-linkbtn" wire:click="startFresh" title="Delete this scenario's demo accounts and build them again">↺ Start fresh</button>
</div>

@if ($current['kind'] === 'system')
    <div class="ut-note-box">⚙️ <b>Behind the scenes.</b> This rule runs on its own (a job, a calculation or a check). Look for its result on the screen; if it can't be seen there, the automated test covers it, so choose "Skip for now".</div>
@endif

@if (! empty($current['setup']))
    <div style="font-weight:800; margin:16px 0 4px;">Already set up for you</div>
    <ul class="ut-steps ut-setup">
        @foreach ($current['setup'] as $line)
            <li>{{ \Illuminate\Support\Str::ucfirst($line) }}</li>
        @endforeach
    </ul>
@endif

<div style="font-weight:800; margin:16px 0 4px;">What to do</div>
<ol class="ut-steps">
    @foreach ($current['steps'] as $step)
        <li>{{ \Illuminate\Support\Str::ucfirst($step) }}</li>
    @endforeach
</ol>

<div class="ut-expect">✅ <b>It worked if:</b>
    @if (count($current['expects']) > 1)
        <ul style="margin:6px 0 0 18px;">
            @foreach ($current['expects'] as $line)
                <li>{{ \Illuminate\Support\Str::ucfirst($line) }}</li>
            @endforeach
        </ul>
    @else
        {{ \Illuminate\Support\Str::ucfirst($current['expects'][0] ?? $current['expect']) }}
    @endif
</div>

@isset($current['note'])
    <div class="ut-note-box">ℹ️ {{ $current['note'] }}</div>
@endisset

<details class="ut-spec">
    <summary>Show the spec{{ $current['plain'] ? ' (the steps above are a plain-English version)' : '' }}</summary>
    <pre>{{ $current['gherkin'] }}</pre>
</details>
