<x-layouts::guardian>
    <style>
        .cl-email { font-weight:800; color:var(--ink); font-size:17px; word-break:break-all; margin-bottom:14px; }
        .cl-pw { background:var(--teal-tint); border:1px solid var(--teal); border-radius:12px; padding:12px 16px; margin-bottom:14px; }
        .cl-pw .v { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:20px; font-weight:800; color:var(--teal-deep); }
    </style>

    <a href="{{ route('guardian.account') }}" class="g-btn g-btn-quiet" style="margin-left:-6px;">← Settings</a>
    <h1 class="g-page-h">Logins and passwords</h1>
    <p class="g-page-sub">See a child's password whenever they forget it. Reset it only if a device is lost or shared.</p>

    @if (session('reset_done'))
        <div class="g-flash" role="status">New password set for {{ session('reset_done') }} — it's shown below.</div>
    @endif

    @php($revealed = session('revealed'))

    @forelse ($children as $child)
        <section class="g-card" aria-label="{{ $child->name }}">
            <h2 style="margin-bottom:12px;">{{ $child->name }}</h2>
            <p class="g-label">Login email</p>
            <div class="cl-email">{{ $child->email }}</div>

            @if ($revealed && $revealed['id'] === $child->id)
                <div class="cl-pw">
                    <p class="g-label">Password</p>
                    @if ($revealed['password'])
                        <span class="v">{{ $revealed['password'] }}</span>
                    @else
                        <span class="g-p">No saved password yet — choose <strong>Reset password</strong> to make one you can see.</span>
                    @endif
                </div>
            @endif

            {{-- PH-06: seeing the password is the everyday action, so it leads; reset is the rarer, quieter one. --}}
            <div class="g-btns">
                <form method="POST" action="{{ route('guardian.children.reveal', $child) }}">
                    @csrf
                    <button type="submit" class="g-btn"><x-guardian.icon name="key" :size="18" /> Show password</button>
                </form>
                <form method="POST" action="{{ route('guardian.children.reset', $child) }}"
                      data-confirm="Reset {{ $child->name }}'s password? The current one stops working."
                      onsubmit="return confirm(this.dataset.confirm)">
                    @csrf
                    <button type="submit" class="g-btn g-btn-out">Reset password</button>
                </form>
            </div>
        </section>
    @empty
        <div class="g-card" style="text-align:center; padding:36px 22px;">
            <h2>No children yet</h2>
            <p class="g-p" style="margin:6px 0 16px;">Add a child and their login appears here.</p>
            <a href="{{ route('child.setup') }}" class="g-btn"><x-guardian.icon name="plus" /> Add child</a>
        </div>
    @endforelse

    @if ($children->isNotEmpty())
        <a href="{{ route('child.setup') }}" class="g-btn g-btn-out"><x-guardian.icon name="plus" :size="18" /> Add another child</a>
    @endif
</x-layouts::guardian>
