# Native apps (Capacitor)

The SmoothSeas native apps are a thin **[Capacitor](https://capacitorjs.com) shell around
the live Laravel/Livewire web app**. The shell loads the site in a native WebView, so the
UI is the real web app at **100 % fidelity** — there is no second UI to build or keep in
sync. The native layer only adds the app icon, splash, status-bar styling, local
streak/progress reminders, and (pending Firebase) push.

!!! note "Where this lives"
    All native work is on the **`capacitor-shell`** branch (worktree
    `/root/dev/formynieces-capacitor`), **never on `main`**, until a deliberate merge.
    `main` stays free of app code; web changes it carries reach the apps automatically
    (they just load the updated site).

## The two apps

Separate installs, distinct app IDs, each opening straight to **its own sign-in** (no
marketing homepage; navigation locked to the app domain):

| App | Directory | App ID | Opens | Android name |
|---|---|---|---|---|
| **Parent** | `mobile-parent/` | `org.smoothseas.app` | `/login` | SmoothSeas Parent |
| **Kids** | `mobile-child/` | `org.smoothseas.child` | `/go` | SmoothSeas Kids |

The app ID is the store identity and lets both apps (and, below, a dev flavour) coexist on
one device.

## Environments & testing — the important part

A wrapping app has no code of its own to deploy — **"which environment" is just which URL
the shell loads.** So the web app's three environments (see [Environments](../operations/environments.md))
map to the app by its target URL:

| Flavour | App ID | Loads | Who |
|---|---|---|---|
| **Prod** (store build) | `org.smoothseas.app` / `.child` | `https://smoothseas.org` | real users |
| **Dev** (test build) | `org.smoothseas.app.dev` / `.child.dev` | `https://dev.smoothseas.org` | you, testing |

!!! tip "Best practice: a separate, watermarked dev build"
    Keep a **dev flavour** with a `.dev` app-ID suffix and a visibly different name
    (e.g. *“SmoothSeas Parent (DEV)”*) that points at `dev.smoothseas.org`. Because the app
    ID differs, it **installs side-by-side** with the prod app and can't be confused with
    it. Test on the dev flavour against dev/seeded data; ship the prod flavour to the
    stores. This is the native equivalent of the `dev` vs `prod` web domains.

**Why there's no separate "test domain" like the web had:** there is — it's still
`dev.smoothseas.org`. The difference is that a *browser* just visits a different URL,
whereas an *installed app* has its target URL baked in at build time, so testing a
different environment means installing the **dev-flavour build** rather than typing a
different address.

### How changes reach users

This is the payoff of the wrapper model:

- **Web changes** (Livewire UI, features, fixes — ~95 % of work): deploy the normal way
  (**push to `main` → prod**, see [Deployment](../operations/deployment.md)). They appear
  in the installed apps **instantly on next load** — no rebuild, no store resubmission.
- **Native changes only** (app icon, splash, plugins, permissions, the target URL, a new
  Capacitor version): require a **rebuild and a store resubmission** of the prod flavour.

!!! warning "Test flow vs the web"
    1. Make the change (web-side: on a branch → `main`; native-side: on `capacitor-shell`).
    2. It lands on **dev** (`dev.smoothseas.org`); test it in the **dev-flavour app**.
    3. Promote: web change → merge to `main` (auto-deploys to prod, live in the app);
       native change → rebuild the **prod flavour** and submit to TestFlight / Play.

## Downloads (Android sideload)

**Release-signed** APKs for both apps are served publicly over HTTPS (no password):

**<https://dev.smoothseas.org/apps/>** → `smoothseas-parent.apk`, `smoothseas-kids.apk`
(plus `-dev.apk` dev-flavour builds).

Served by Caddy from `/opt/smoothseas-apps/` (the APKs are **copied** there after each
build — see Build below). To install: open the page on an Android phone, tap an app, allow
“install from unknown sources”.

!!! warning "Uninstall the old build first"
    The prod APKs are signed with the release keystore (set up 2026-11-30). A release build
    **will not update over an older debug/differently-signed install** — Android refuses a
    signature change. Uninstall any previous SmoothSeas build before installing a new one.

## Build toolchain

| Platform | Where | Needs |
|---|---|---|
| **Android** | the VPS | JDK 21 (`/opt/jdk/jdk-21.*`) + Android SDK 36 (`/opt/android-sdk`) |
| **iOS** | GitHub Actions **macOS** runner (`macos-15`) | free for unsigned; 4 Apple secrets for signed → TestFlight |

```bash
# Android release APK, signed (per app):
export JAVA_HOME=/opt/jdk/jdk-21.0.12.1+1 ANDROID_HOME=/opt/android-sdk
export PATH=$JAVA_HOME/bin:$PATH
cd mobile-parent/android && ./gradlew assembleProdRelease --no-daemon
#   -> app/build/outputs/apk/prod/release/app-prod-release.apk
# then publish for download:
cp app/build/outputs/apk/prod/release/app-prod-release.apk /opt/smoothseas-apps/smoothseas-parent.apk
```

### Android release signing

`assembleProdRelease` signs the APK from credentials in each app's gitignored
`android/keystore.properties`, which `build.gradle` loads into `signingConfigs.release`:

- **Keystores:** `/root/dev/formynieces-capacitor/.keystores/smoothseas-{child,parent}-release.jks`
  (the `.keystores/` dir and `**/keystore.properties` are gitignored — keys and passwords are
  **never committed**).
- **Back these up off-box.** A lost release key means you can never ship an update to that
  app on the Play Store.
- Without `keystore.properties`, a release build falls back to unsigned (won't install).

Versions live in `android/app/build.gradle` (`versionCode` / `versionName`) and the iOS
pbxproj (`CURRENT_PROJECT_VERSION` / `MARKETING_VERSION`). Current: **1.0.4** (Android
`versionCode 5`; the iOS build number is the GitHub Actions run number). Released 2026-12-29.

**Camera and microphone (ZM-06).** Both apps declare `CAMERA` and `RECORD_AUDIO` on Android,
plus `NSCameraUsageDescription` and `NSMicrophoneUsageDescription` on iOS, so the
[in-app Zoom class](../operations/live-classes-zoom.md) can use them. Capacitor's WebView asks
for the runtime permission when the page first needs it. From 1.0.4 the Kids app's iOS reasons
name live class in words a child understands. If the macOS runner for one app's signed job never
starts, the job is cancelled at 15 minutes: re-run it with `gh run rerun <id> --failed`.

### iOS → TestFlight (GitHub Actions, no Mac needed)

iOS is built, signed, and shipped to TestFlight entirely on GitHub's **free public macOS
runners** (`macos-15`) — no local Mac or Xcode. Workflow: `.github/workflows/mobile-ios.yml` (on the
`capacitor-shell` branch). Signing is **App Store Connect API-key automatic**: Xcode creates
and renews the distribution certificate + provisioning profiles in the cloud, so there is no
`.p12` or `.mobileprovision` to manage.

Jobs:

1. **preflight** (ubuntu) — checks whether the Apple secrets exist and gates the signed job.
2. **build** (macOS) — unsigned compile of both apps; always runs, proves they build.
3. **signed-archive** (macOS) — archives, exports a signed `.ipa`, uploads to TestFlight.
   Runs automatically once the four secrets below are set. The build number is the workflow
   run number, so App Store Connect never rejects a duplicate build.

!!! note "Runner image"
    Use `macos-15` (Apple Silicon) — GitHub's current free default, with good availability.
    We previously pinned `macos-13` (Intel), but those runners are being retired and the
    free-tier queue for them stalled indefinitely (jobs sat `queued` with no runner). An
    older `macos-14` attempt once errored `macos-14-arm64-us-default is not supported`; that
    was transient — `macos-15` resolves cleanly.

**Required GitHub repository secrets** (Settings → Secrets and variables → Actions) — all
created in the browser, no Mac:

| Secret | What | Where to get it |
|---|---|---|
| `APPLE_TEAM_ID` | 10-char Team ID | developer.apple.com → Membership |
| `ASC_KEY_ID` | API Key ID | App Store Connect → Users and Access → Integrations → Keys |
| `ASC_ISSUER_ID` | Issuer UUID | same page, above the key list |
| `ASC_KEY_P8_BASE64` | the `AuthKey_*.p8`, base64-encoded | downloaded once when creating the key (`base64 -w0 AuthKey_*.p8`) |

**One-time Apple setup:** the API key needs **App Manager** role, and an **app record** must
exist in App Store Connect for each bundle id (`org.smoothseas.app`, `org.smoothseas.child`)
before TestFlight will accept uploads.

**Trigger:** push to `capacitor-shell` touching `mobile-*/**` or the workflow, or run it
manually (`gh workflow run mobile-ios.yml`). Watch with `gh run watch <id>`.

## Notifications

- **On-device reminders** (daily streak/progress nudge) via Capacitor Local Notifications —
  work offline, no server, no Firebase.
- **Server push** (FCM → Android + iOS-via-APNs): `device_tokens` table + `POST /device-tokens`
  registration + `FcmSender` + the `notify:streak-reminders` command. No-ops cleanly until
  `FCM_PROJECT_ID` + `FCM_CREDENTIALS` are set. (Lives on `capacitor-shell`.)

## Pushing to production (the stores)

“Production” for the **binary** means getting the prod-flavour build to testers, then the stores:

- **iOS:** push to `capacitor-shell` → CI archives, signs, and uploads to **TestFlight**
  automatically. Add yourself (and others) as **Internal Testers** in App Store Connect →
  install via the TestFlight app. Public launch is a **separate, manual** step — submit for
  App Review and release; a TestFlight upload never auto-publishes to the App Store. This can
  later be automated too (App Store Connect API / fastlane), gated behind a deliberate trigger.
- **Android:** signed release APKs are built on the VPS (`assembleProdRelease`) and sideloaded
  from `/apps/`. For a managed tester channel, the equivalent is Google Play **internal
  testing** (release AAB → Play Console, needs a Play Developer account) or Firebase App
  Distribution.

Remember: you only do this for **native-layer** changes. Everything web deploys through
`main` as usual and is live in the apps immediately.
