# Live classes in the app (Zoom Meeting SDK)

The child's **Join class** button opens `/class`, a SmoothSeas page that runs the Zoom meeting
(Meeting SDK, component view) beside the **activity panel** (live questions, teacher nudges, sent
practice). Specified by **`zoom_class.feature`** (`ZM-01`–`ZM-11`).

!!! note "Status (2026-12-29)"
    Live on prod since `a9e5c3b`, but **switched off there**: prod has no SDK keys, so Join class
    still opens the Zoom app. It is switched on in dev (`dev.smoothseas.org`), which has the keys.

## How it decides: in-app or the Zoom app

`App\Services\Classes\ClassDoor` is the one gate for every way into class:

1. `open($student)` refuses paused families, children with no class, outside the join window, or
   when no meeting is set. Everyone gets the same message Join class has always given.
2. `inAppReady($group)` is true only when the server has SDK keys **and** the class meeting has a
   number the SDK can use **and** a plain passcode. Otherwise Join class opens the Zoom app.
3. `/class/join?via=zoom` always opens the Zoom app. That's the page's **Open in Zoom** button.

`ZoomMeetingSdk` signs an attendee-only HS256 join pass that expires when the class ends
(`class_sessions.ends_at`).

## Configuration

| Setting | Where | Notes |
|---|---|---|
| `ZOOM_SDK_CLIENT_ID` / `ZOOM_SDK_CLIENT_SECRET` | `.env` → `services.zoom.*` | Meeting SDK **General App** "SmoothSeas Classes" on classes@smoothseas.org. Never print the secret. |
| Meeting link + **plain passcode** | Teacher's *Live class* page (`settings`: `class_meeting_url_{group}`, `class_meeting_passcode_{group}`) | The `pwd=` in an invite link is encrypted and the web SDK cannot use it, so the teacher types the plain passcode. |
| Class days and times | `config/classes.php` | The join window opens before `start` and closes at `end`. |

### Turning it on for prod — in this order

1. Ship the native apps that ask for camera and microphone (**ZM-06**, done in v1.0.4, see
   [Native apps](../mobile/native-apps.md)). Children on older builds get a failed join and fall
   back to Open in Zoom.
2. Check on a real Android phone and iPhone that a child who says no to the microphone can still
   see and hear the class, and whether audio needs a **Join audio** tap. *Not yet verified.*
3. Add the two SDK keys to the prod `.env` and redeploy.

### Teacher's meeting settings

- **Waiting room:** if it's on, each child sits on Zoom's small "The host will let you in soon"
  box until the teacher admits them. Only children ClassDoor lets through ever get a join pass,
  so turning it off for the class meeting is safe. *Decision pending.*
- Free Zoom caps meetings at 40 minutes. Classes need Pro.

## The page layout

- **≥ 900 px wide:** class and activity panel side by side.
- **Phones:** **Class | Activity** tabs. On the Activity tab the meeting moves off screen but is
  never removed, so sound keeps playing. A new activity lights a badge and switches tabs.
- **Fitting Zoom on screen** (`resources/js/class-room-fit.js`): Zoom only takes a tile size,
  and in speaker view it stacks her own tile at the same size under the teacher's, then its
  Mute / Video / Leave bar. After each draw the page measures Zoom's whole view and solves for the
  tile size that fits above the fold and the tab bar. It re-runs on join, resize, rotate and
  people joining or leaving. Resizes are skipped while she's on hold in the waiting room, because
  Zoom rejects them there with error 5004.
- If anything stops the join, the page tears Zoom down (its error dialog covers the whole
  page) and shows **Open in Zoom**.

## Testing and audits

| What | How |
|---|---|
| Server rules | `tests/Feature/ZoomClassTest.php` |
| Layout at 10 screen sizes (fake meeting → fallback) | `tests/Browser/ZoomClassRoomBrowserTest.php`. Set `ZM_AUDIT_OUT=/path.json` to also save measurements and screenshots. |
| Tile-size solver | `tests/Browser/ZoomClassFitBrowserTest.php` runs `class-room-fit.js` against a simulated speaker view. |
| **Live audit** in a real meeting | On dev, with the meeting running: one Playwright browser (fake camera and mic) logs in as a test child, opens `/class`, screenshots the waiting room at all 10 sizes, waits for the host to admit her, then resizes through the sizes again. The 2026-12-29 audit and its before/after screenshots are in the "Class page screen audit" artifact. |

Run the live audit when a class meeting is open. You need the join window open on dev (widen
`config/classes.php` temporarily, and re-time today's `class_sessions` row so the join pass
doesn't expire), and the host must admit the test child.
