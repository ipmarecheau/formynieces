<?php

namespace Tests\Support;

use App\Services\Push\PushMessage;
use App\Services\Push\PushSender;
use Illuminate\Support\Collection;

/**
 * Captures every PushMessage a trigger hands to the sender, so a test can assert who was
 * pushed, with what words and which deep link — without devices, gateways or quiet hours.
 */
class RecordingPushSender extends PushSender
{
    /** @var array<int, PushMessage> */
    public array $sent = [];

    public function __construct() {}

    public function send(PushMessage $message): array
    {
        $this->sent[] = $message;

        return [];
    }

    /** @return Collection<int, PushMessage> */
    public function ofType(string $type): Collection
    {
        return collect($this->sent)->where('type', $type)->values();
    }

    /** @return Collection<int, PushMessage> */
    public function to(int $userId, ?string $type = null): Collection
    {
        return collect($this->sent)
            ->where('userId', $userId)
            ->when($type !== null, fn (Collection $c) => $c->where('type', $type))
            ->values();
    }
}
