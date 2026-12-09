import type { CapacitorConfig } from '@capacitor/cli';

/**
 * SmoothSeas — CHILD app (Capacitor native shell).
 *
 * Opens straight to the kid-branded student sign-in (/go), never the marketing homepage.
 * The UI is the real Laravel/Livewire web app at 100% fidelity; the native layer adds the
 * icon, splash, dark status bar (child surfaces stay dark), local streak reminders, and
 * (pending Firebase) push.
 *
 * Separate app / separate install from the parent app (distinct appId). While testing
 * against the dev server, set `server.url` to http://<lan-ip>:8000/go and `cleartext: true`.
 */
const config: CapacitorConfig = {
  appId: 'org.smoothseas.child',
  appName: 'SmoothSeas Kids',
  webDir: 'www',
  server: {
    url: 'https://smoothseas.org/go',
    cleartext: false,
    allowNavigation: ['smoothseas.org', 'www.smoothseas.org'],
    // Shown when smoothseas.org can't be reached (no signal), instead of a raw error.
    errorPath: 'offline.html',
  },
  // Tells the website which app is asking (NA-01), so it can keep this app on its own
  // screens, log out to this app's sign-in, and hide social sign-in (which would open the
  // phone's browser and leave the app signed out).
  appendUserAgent: 'SmoothSeasKids',
  backgroundColor: '#06182e',
  android: { backgroundColor: '#06182e' },
  ios: { backgroundColor: '#06182e', contentInset: 'always', allowsLinkPreview: false },
  plugins: {
    // Keeps the brand splash up until the first page has drawn (the page hides it), so there
    // is no white flash; 3 s is the fallback if the page never loads.
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: '#06182e',
      showSpinner: false,
    },
    // The status bar sits above the page, in the app's colour.
    StatusBar: {
      overlaysWebView: false,
      style: 'DARK',
      backgroundColor: '#06182e',
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    // Local reminders (LR-01..07): a monochrome status-bar icon + teal accent so Android
    // shows the anchor, not a gray square. Scheduling itself is driven by the web bridge.
    LocalNotifications: {
      smallIcon: 'ic_stat_notify',
      iconColor: '#0D7D8C',
    },
  },
};

export default config;
