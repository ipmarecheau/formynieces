<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\ContactMessage;
use App\Models\OnboardingCall;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Carbon;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

/**
 * The public marketing pages: about, FAQ, contact and the parent onboarding
 * call booking (AB-01..04, FQ-01..05, CU-01..02, OC-01..04).
 */
class PublicPageController extends Controller
{
    public function about(): View
    {
        return view('about');
    }

    public function faq(): View
    {
        return view('faq');
    }

    /** HT-01..03: the learning method, step by step, with the research behind each choice. */
    public function howWeTeach(): View
    {
        return view('how-we-teach');
    }

    public function contact(): View
    {
        return view('contact');
    }

    public function terms(): View
    {
        return view('legal.terms');
    }

    public function privacy(): View
    {
        return view('legal.privacy');
    }

    /**
     * XML sitemap of the public, indexable pages — submitted to Google Search
     * Console so every marketing page is discovered and crawled.
     */
    public function sitemap(): Response
    {
        $urls = [
            url('/'),
            route('about'),
            route('faq'),
            route('how-we-teach'),
            route('contact'),
            route('book.call'),
            route('terms'),
            route('privacy'),
            route('blog.index'),
        ];

        foreach (Article::published()->orderByDesc('published_at')->pluck('slug') as $slug) {
            $urls[] = route('blog.show', $slug);
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n";
        foreach ($urls as $url) {
            $xml .= '  <url><loc>'.e($url).'</loc></url>'."\n";
        }
        $xml .= '</urlset>'."\n";

        return response($xml, 200, ['Content-Type' => 'application/xml']);
    }

    public function sendContact(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190'],
            'topic' => ['required', 'in:onboarding,billing,technical,feedback,general'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        ContactMessage::create($validated);

        return redirect()
            ->route('contact')
            ->with('contact_sent', true);
    }

    /**
     * The web app manifest for Add to Home Screen. No start_url, so the icon opens the page it
     * was added from (a child adds /go, a parent adds /login).
     */
    public function manifest(): JsonResponse
    {
        return response()->json([
            'name' => 'SmoothSeas',
            'short_name' => 'SmoothSeas',
            'description' => 'SEA prep for Standards 3–5: live classes, a smart tutor app and past papers.',
            'id' => '/',
            'scope' => '/',
            'display' => 'standalone',
            'background_color' => '#071d27',
            'theme_color' => '#071d27',
            'icons' => [
                ['src' => asset('icon-192.png'), 'sizes' => '192x192', 'type' => 'image/png'],
                ['src' => asset('icon-512.png'), 'sizes' => '512x512', 'type' => 'image/png'],
                ['src' => asset('icon-512.png'), 'sizes' => '512x512', 'type' => 'image/png', 'purpose' => 'maskable'],
            ],
        ], 200, ['Content-Type' => 'application/manifest+json'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }

    public function book(): View
    {
        return view('book', [
            'booked' => OnboardingCall::find(session('booked_call')),
        ]);
    }

    /**
     * The first and last start times for a 15-minute call on a day (Trinidad & Tobago time):
     * weekdays 5pm–8pm, Saturdays 8am–5pm, no Sundays.
     *
     * @return array{0: string, 1: string}|null
     */
    public static function callWindow(Carbon $day): ?array
    {
        return match (true) {
            $day->isSunday() => null,
            $day->isSaturday() => ['08:00', '16:45'],
            default => ['17:00', '19:45'],
        };
    }

    public function bookCall(Request $request): RedirectResponse
    {
        // A low-friction request form: the parent picks a date and time that suits them
        // and leaves contact details; we confirm the exact slot on follow-up.
        $validated = $request->validate([
            'parent_name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190'],
            'phone' => ['nullable', 'string', 'max:40'],
            'child_standard' => ['nullable', 'in:Standard 3,Standard 4,Standard 5'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'call_date' => ['required', 'date', 'after_or_equal:today'],
            'call_time' => ['required', 'date_format:H:i'],
        ], [
            'call_date.after_or_equal' => 'Pick today or a later day.',
        ]);

        // #22: only request times we can actually take — inside the published hours.
        $window = self::callWindow(Carbon::parse($validated['call_date']));
        if ($window === null) {
            throw ValidationException::withMessages(['call_date' => "We don't take calls on Sundays. Pick a weekday or a Saturday."]);
        }
        if ($validated['call_time'] < $window[0] || $validated['call_time'] > $window[1]) {
            throw ValidationException::withMessages(['call_time' => 'Pick a time between '.Carbon::parse($window[0])->format('g:ia').' and '.Carbon::parse($window[1])->format('g:ia').' that day.']);
        }

        $call = OnboardingCall::create([
            ...$validated,
            'status' => 'requested',
        ]);

        return redirect()
            ->route('book.call')
            ->with('booked_call', $call->id);
    }
}
