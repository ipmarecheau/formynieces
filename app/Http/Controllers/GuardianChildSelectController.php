<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\Guardian\ChildContext;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * PH-02 — a child chip in the parent top bar. Remembers the chosen child, then returns to the page
 * the parent was on. Pages addressed by child (homework, past papers) reopen for the new child.
 */
class GuardianChildSelectController extends Controller
{
    /** Parent pages whose URL names the child: switching reopens the same page for the new child. */
    private const CHILD_ROUTES = ['guardian.homework', 'guardian.past-papers'];

    /** Parent pages that read the chosen child from the session. */
    private const PLAIN_ROUTES = ['guardian.dashboard', 'guardian.progress', 'guardian.class', 'guardian.account', 'guardian.family', 'guardian.children'];

    public function __invoke(Request $request, User $child, ChildContext $context): RedirectResponse
    {
        abort_unless($context->choose($request->user(), $child->id), 404);

        $to = (string) $request->query('to', '');

        // Audit r2 N16: a paper's detail or review page belongs to one child — land on the new child's papers.
        if (str_starts_with($to, 'guardian.past-papers.')) {
            $to = 'guardian.past-papers';
        }

        if (in_array($to, self::CHILD_ROUTES, true)) {
            return redirect()->route($to, $child);
        }

        if (in_array($to, self::PLAIN_ROUTES, true)) {
            return redirect()->route($to);
        }

        return redirect()->route('guardian.dashboard');
    }
}
