<?php

declare(strict_types=1);

namespace App\Services\Guardian;

use App\Models\User;
use Illuminate\Support\Collection;

/**
 * PH-02 — the child a parent is looking at, remembered across every parent page.
 *
 * The choice lives in the session, so Home, Progress, Class, homework, past papers, the
 * reconciliation banner and the learning controls all follow the same child. A stale or foreign id
 * never leaks through: only one of the guardian's own children is ever returned.
 */
class ChildContext
{
    public const SESSION_KEY = 'guardian.child_id';

    /**
     * The guardian's children, in a stable order (the switcher's order).
     *
     * @return Collection<int, User>
     */
    public function children(User $guardian): Collection
    {
        return $guardian->students()->orderBy('name')->get();
    }

    /** The chosen child: the remembered one if it is still the guardian's, otherwise the first. */
    public function current(User $guardian): ?User
    {
        $children = $this->children($guardian);
        $chosen = session(self::SESSION_KEY);

        return ($chosen !== null ? $children->firstWhere('id', (int) $chosen) : null) ?? $children->first();
    }

    /** Remember a child as the chosen one. Returns false when the child is not this guardian's. */
    public function choose(User $guardian, int $childId): bool
    {
        if (! $guardian->students()->whereKey($childId)->exists()) {
            return false;
        }

        session([self::SESSION_KEY => $childId]);

        return true;
    }
}
