{{-- HW-05: a child's uploaded pages at full size, in the teacher portal. --}}
<div style="display:grid;gap:14px;">
    @foreach ($submission->pages as $page)
        @if ($page->isImage())
            <a href="{{ route('homework.page', $page) }}" target="_blank" rel="noopener">
                <img src="{{ route('homework.page', $page) }}" alt="Page {{ $loop->iteration }}" style="width:100%;height:auto;border-radius:8px;border:1px solid #e5e7eb;">
            </a>
        @else
            <a href="{{ route('homework.page', $page) }}" target="_blank" rel="noopener" style="font-weight:600;text-decoration:underline;">Open page {{ $loop->iteration }} (PDF)</a>
        @endif
    @endforeach
</div>
