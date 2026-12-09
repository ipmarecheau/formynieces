<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    // Provider-agnostic LLM client (see App\Services\LlmService). Any
    // OpenAI-compatible chat API — default is OpenRouter serving a Qwen model.
    'llm' => [
        'key' => env('LLM_API_KEY'),
        'model' => env('LLM_MODEL', 'z-ai/glm-5'),
        'base_url' => env('LLM_BASE_URL', 'https://openrouter.ai/api/v1'),
        'referer' => env('LLM_REFERER'), // optional OpenRouter attribution
        'title' => env('LLM_TITLE', 'SmoothSeas'),

        // Fallback routing (OpenRouter). When the primary model's provider is rate-limited or down
        // (e.g. the qwen shared-pool 429), OpenRouter tries these OTHER models in order instead of
        // erroring. Comma-separated model ids, e.g. "qwen/qwen-2.5-72b-instruct,meta-llama/llama-3.1-70b-instruct".
        'fallback_models' => array_values(array_filter(array_map('trim', explode(',', (string) env('LLM_FALLBACK_MODELS', 'qwen/qwen3-max,anthropic/claude-haiku-4.5'))))),
        // Optional preferred provider order for the primary model (comma-separated), e.g. "Alibaba,DeepInfra".
        'provider_order' => array_values(array_filter(array_map('trim', explode(',', (string) env('LLM_PROVIDER_ORDER', ''))))),

        // School-journal digitisation (SJ-07). Vision-capable model ids — primary first,
        // then fallbacks tried in order when a call fails or returns junk. Chosen by
        // `php artisan sj:ocr-benchmark` (see tests/fixtures/graded_paper.jpg):
        // gemma-3-4b scored 6/6 at $0.000048/call; the free tiers matched at $0.
        'vision_model' => env('LLM_VISION_MODEL'),
        'vision_fallback_models' => array_values(array_filter(array_map('trim', explode(',', (string) env('LLM_VISION_FALLBACK_MODELS', ''))))),
        // Source-paper extraction is an explicit admin/CLI action, never a runtime dependency.
        'past_paper_model' => env('LLM_PAST_PAPER_MODEL', env('LLM_VISION_MODEL')),
        'past_paper_fallback_models' => array_values(array_filter(array_map('trim', explode(',', (string) env('LLM_PAST_PAPER_FALLBACK_MODELS', env('LLM_VISION_FALLBACK_MODELS', '')))))),
        // Page-image vectorisation is kept separate from PDF text extraction: it uses a vision
        // request to recreate diagrams as SVG after questions have been drafted.
        'past_paper_illustration_model' => env('LLM_PAST_PAPER_ILLUSTRATION_MODEL', env('LLM_PAST_PAPER_MODEL', env('LLM_VISION_MODEL'))),
        'past_paper_illustration_fallback_models' => array_values(array_filter(array_map('trim', explode(',', (string) env('LLM_PAST_PAPER_ILLUSTRATION_FALLBACK_MODELS', env('LLM_PAST_PAPER_FALLBACK_MODELS', env('LLM_VISION_FALLBACK_MODELS', ''))))))),

        // AI governance budget (AG-01..04). Per-student, per-month, in USD.
        // Discretionary AI (clarify chat, re-teach, worked examples) stops at the soft
        // cap; essential AI (essay grading, guardian summaries) runs to the hard cap.
        'monthly_cap_usd' => (float) env('LLM_MONTHLY_CAP_USD', 1.50),
        'monthly_soft_cap_usd' => (float) env('LLM_MONTHLY_SOFT_CAP_USD', 1.00),
        // Cost fallback ONLY when the provider omits usage.cost — the real charged cost
        // (OpenRouter usage.cost) is preferred. Defaults are z-ai/glm-5's real rates
        // (chosen by the teaching-model eval: top Socratic quality that stays under the cap).
        'price_input_per_mtok' => (float) env('LLM_PRICE_INPUT_PER_MTOK', 0.60),
        'price_output_per_mtok' => (float) env('LLM_PRICE_OUTPUT_PER_MTOK', 1.92),

        // AG-05..07: daily ACTIVE guided-learning cap (lessons/tutorials/chat/re-teach).
        // Practice is unlimited and never counts. Default 2 hours (the Alpha model).
        'guided_daily_seconds' => (int) env('LLM_GUIDED_DAILY_SECONDS', 7200),
        // AG-11: the final-countdown banner appears when this little guided time is left
        // (default 60s — "less than a minute", with a live timer that reddens at 5s).
        'guided_warn_seconds' => (int) env('LLM_GUIDED_WARN_SECONDS', 60),

        // AG-12..15: child-safety moderation classifier (screens tutor input + output).
        'guard_model' => env('LLM_GUARD_MODEL', 'meta-llama/llama-guard-4-12b'),
    ],

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],

        // LC-04 — incoming webhook the chat widget pings when a parent writes in.
        'chat_webhook' => env('SLACK_CHAT_WEBHOOK_URL'),
    ],

    'chat' => [
        'notify_email' => env('CHAT_NOTIFY_EMAIL', 'admin@smoothseas.org'),
    ],

    // Cloudflare Turnstile — registration CAPTCHA. Without a secret key the
    // TurnstileService passes (dev/test) so the form is never blocked locally.
    'turnstile' => [
        'site_key' => env('TURNSTILE_SITE_KEY'),
        'secret_key' => env('TURNSTILE_SECRET_KEY'),
        'verify_url' => env('TURNSTILE_VERIFY_URL', 'https://challenges.cloudflare.com/turnstile/v0/siteverify'),
    ],

    // Social login (Laravel Socialite). Each provider lights up only when its
    // credentials are present; absent creds simply hide that provider's button.
    'google' => [
        'client_id' => env('GOOGLE_CLIENT_ID'),
        'client_secret' => env('GOOGLE_CLIENT_SECRET'),
        'redirect' => env('GOOGLE_REDIRECT_URI'),
    ],

    // Microsoft identity platform — covers Hotmail / Outlook / Live accounts.
    'microsoft' => [
        'client_id' => env('MICROSOFT_CLIENT_ID'),
        'client_secret' => env('MICROSOFT_CLIENT_SECRET'),
        'redirect' => env('MICROSOFT_REDIRECT_URI'),
    ],

    'yahoo' => [
        'client_id' => env('YAHOO_CLIENT_ID'),
        'client_secret' => env('YAHOO_CLIENT_SECRET'),
        'redirect' => env('YAHOO_REDIRECT_URI'),
    ],

    'facebook' => [
        'client_id' => env('FACEBOOK_CLIENT_ID'),
        'client_secret' => env('FACEBOOK_CLIENT_SECRET'),
        'redirect' => env('FACEBOOK_REDIRECT_URI'),
    ],

    // LinkedIn via OpenID Connect (Socialite's 'linkedin-openid' driver returns email).
    'linkedin-openid' => [
        'client_id' => env('LINKEDIN_CLIENT_ID'),
        'client_secret' => env('LINKEDIN_CLIENT_SECRET'),
        'redirect' => env('LINKEDIN_REDIRECT_URI'),
    ],

    'tiktok' => [
        'client_id' => env('TIKTOK_CLIENT_ID'),
        'client_secret' => env('TIKTOK_CLIENT_SECRET'),
        'redirect' => env('TIKTOK_REDIRECT_URI'),
    ],

    // Twilio Verify — phone verification, WhatsApp-first with SMS fallback.
    // Without credentials the stub phone-verification driver is used (dev/test).
    'twilio' => [
        'account_sid' => env('TWILIO_ACCOUNT_SID'),
        'auth_token' => env('TWILIO_AUTH_TOKEN'),
        'verify_service_sid' => env('TWILIO_VERIFY_SERVICE_SID'),
    ],

    // Phone verification is permanently disabled: the phone number is captured
    // at registration but never verified, and email verification alone opens
    // onboarding. This is hardcoded off (the PHONE_VERIFICATION_ENABLED env var
    // is intentionally ignored) so no environment can re-gate onboarding on a
    // phone OTP. To bring the feature back, restore env('PHONE_VERIFICATION_ENABLED')
    // and configure the TWILIO_* credentials above.
    'phone_verification' => [
        'enabled' => false,
    ],

    // QA walkthrough surface (manifest + report inbox). Token-gated; set QA_ACCESS_TOKEN
    // in the environment. Empty token disables the QA routes entirely (default).
    'qa' => [
        'token' => env('QA_ACCESS_TOKEN'),
    ],

    // Self-hosted push: Apple APNs directly via our own .p8 key (no Firebase).
    'apns' => [
        'key_id' => env('APNS_KEY_ID'),
        'team_id' => env('APNS_TEAM_ID'),
        'bundle_id' => env('APNS_BUNDLE_ID', 'org.smoothseas.app'),          // the Parent app
        'kids_bundle_id' => env('APNS_KIDS_BUNDLE_ID', 'org.smoothseas.child'), // the Kids app (children's tokens)
        'private_key' => env('APNS_PRIVATE_KEY'), // PEM contents or a path to the .p8
        'production' => (bool) env('APNS_PRODUCTION', false),
    ],

    // Self-hosted push: Android via the FCM HTTP v1 API directly (no Firebase SDK/console).
    'fcm' => [
        'project_id' => env('FCM_PROJECT_ID'),
        'credentials' => env('FCM_CREDENTIALS'), // service-account JSON contents or a path
    ],

    // Nightly persona-simulation agent: a separate monthly USD budget (PA-02), independent
    // of the per-student LLM caps. Runs are skipped once month-to-date spend hits the cap.
    'persona_agent' => [
        'monthly_cap_usd' => (float) env('PERSONA_AGENT_MONTHLY_CAP_USD', 5.0),
        'base_url' => env('PERSONA_AGENT_BASE_URL', 'https://staging.smoothseas.org'),
    ],

];
