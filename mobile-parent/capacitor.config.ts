import type { CapacitorConfig } from '@capacitor/cli';

/**
 * SmoothSeas — PARENT app (Capacitor native shell).
 *
 * Opens straight to the guardian sign-in (/login), never the marketing homepage. The UI
 * is the real Laravel/Livewire web app at 100% fidelity; the native layer adds the icon,
 * splash, status-bar styling, local streak/progress reminders, and (pending Firebase) push.
 *
 * Navigation is locked to the app's own domain; off-domain links open in the system
 * browser. While testing against the dev server, set `server.url` to
 * http://<lan-ip>:8000/login and add `cleartext: true`.
 */
const config: CapacitorConfig = {
  appId: 'org.smoothseas.app',
  appName: 'SmoothSeas Parent',
  webDir: 'www',
  server: {
    url: 'https://smoothseas.org/login',
    cleartext: false,
    allowNavigation: ['smoothseas.org', 'www.smoothseas.org'],
    // Shown when smoothseas.org can't be reached (no signal), instead of a raw error.
    errorPath: 'offline.html',
  },
  // Tells the website which app is asking (NA-01), so it can keep this app on its own
  // screens, log out to this app's sign-in, and hide social sign-in (which would open the
  // phone's browser and leave the app signed out).
  appendUserAgent: 'SmoothSeasParent',
  backgroundColor: '#0d7d8c',
  android: { backgroundColor: '#0d7d8c' },
  ios: { backgroundColor: '#0d7d8c', contentInset: 'always', allowsLinkPreview: false },
  plugins: {
    // Keeps the brand splash up until the first page has drawn (the page hides it), so there
    // is no white flash; 3 s is the fallback if the page never loads.
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: '#0a2240',
      showSpinner: false,
    },
    // The status bar sits above the page, in the app's colour.
    StatusBar: {
      overlaysWebView: false,
      style: 'DARK',
      backgroundColor: '#0d7d8c',
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    // Local reminders: monochrome status-bar icon + teal accent (Android).
    LocalNotifications: {
      smallIcon: 'ic_stat_notify',
      iconColor: '#0D7D8C',
    },
  },
};

export default config;
