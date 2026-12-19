<?php

namespace App\Support;

/**
 * FeelingsCheck — loop v2 audit F11. A child who tells Smooth she feels sad, scared or hurt is never
 * brushed back to maths. This deterministic check (no AI, works with no budget) spots the plain ways a
 * 10-year-old says it, so the chat answers the feeling first and points her to a trusted grown-up.
 */
final class FeelingsCheck
{
    /** Smooth's reply: the feeling first, a trusted grown-up second, the lesson only when she is ready. */
    public const REPLY = "Thank you for telling me — that sounds really hard, and it's okay to feel that way. 💙 "
        .'Please tell a grown-up you trust, like a parent, a guardian or your teacher, so they can help. '
        ."The lesson will be right here whenever you're ready. 🐢";

    private const PATTERN = '/\b(?:i\s*(?:\'?m|am)\s*(?:so\s+|really\s+|very\s+)?(?:sad|scared|afraid|upset|lonely|worried|unhappy|depressed|hurt|crying|frightened|angry)'
        .'|i\s+feel\s+(?:so\s+|really\s+|very\s+)?(?:sad|scared|afraid|upset|lonely|worried|unhappy|depressed|hurt|bad|awful|terrible|alone|angry)'
        .'|i\s+(?:want|wanna)\s+to\s+(?:cry|die|disappear)'
        .'|(?:being|getting)\s+bullied|someone\s+(?:is\s+)?(?:hurting|hitting|bullying)\s+me|i\s+hate\s+myself|nobody\s+likes\s+me|no\s+one\s+likes\s+me)\b/iu';

    public static function soundsUpset(string $message): bool
    {
        $text = preg_replace('/[’‘]/u', "'", $message) ?? $message;

        return preg_match(self::PATTERN, $text) === 1;
    }
}
