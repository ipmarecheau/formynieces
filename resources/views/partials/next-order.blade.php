{{-- CO-29: when an order is finished, hand her straight on to the next unfinished one
     ("Next: Writer's Log →"), as Morning Tide does. Falls back to the Voyage when nothing is left.
     $justDone: the order key just finished (morning_tide | map | writing). $class: the button's class. --}}
@php($nextOrder = auth()->user() ? \App\Livewire\CaptainsOrders::nextOrderFor(auth()->user(), $justDone) : null)
@if ($nextOrder)
    <a href="{{ $nextOrder['url'] }}" class="{{ $class ?? '' }}" data-testid="next-order">Next: {{ $nextOrder['label'] }} →</a>
@elseif ($fallback ?? true)
    <a href="{{ route('student.voyage') }}" class="{{ $class ?? '' }}">Back to my Voyage →</a>
@endif
