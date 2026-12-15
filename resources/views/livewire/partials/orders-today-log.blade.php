{{-- Child-day audit: the day is acknowledged — what she did, the XP, the next class. --}}
<div class="co-daylog" data-testid="today-log">
    <p class="co-daylog-head"><x-orders-icon name="book" /> Today so far</p>
    <ul>
        @if ($todayLog['read'])<li>You read <b>{{ $todayLog['read'] }}</b></li>@endif
        @if ($todayLog['wrote'])<li>You wrote <b>{{ $todayLog['wrote'] }}</b></li>@endif
        @if ($todayLog['xp'] > 0)<li>You earned <b>+{{ $todayLog['xp'] }} XP</b></li>@endif
    </ul>
    @if ($todayLog['nextClass'])<p class="co-daylog-next">See you in class on {{ $todayLog['nextClass'] }}</p>@endif
</div>
