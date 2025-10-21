// A simple, no-op service worker that allows the app to be installed.
// This file is required for PWA installation criteria.

self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  // This is a good place to cache the app shell (HTML, CSS, JS) if needed.
  // For this app, since it's a single file, we'll keep it simple.
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
});

self.addEventListener('fetch', (event) => {
  // We are not implementing any caching strategy here,
  // just letting the browser handle requests as normal.
  // This is sufficient for the app to be installable.
  return;
});
