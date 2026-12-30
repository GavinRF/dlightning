// sw.template.js — BonsaiBox service worker SOURCE.
//
// This file is NOT served in dev. `build.mjs` reads it, replaces the version
// placeholder with a per-build stamp, and writes dist/sw.js. So the only
// place a registrable `sw.js` ever exists is a production build — local dev has no
// service worker by construction (and index.html's registration is also gated to
// non-localhost; see the inline script there). Edit caching behavior HERE.
//
// Scope note: in production the app lives at a sub-path (…/games/bonsaibox/). The
// worker registers with a relative URL, so its scope is that sub-path and every
// path below is relative to it. Keep the precache entries relative ('./', not '/').

const VERSION = '2026-12-30T06-19-51-443Z';
const CACHE = 'bonsaibox-' + VERSION;

// App shell: small, same-origin, must-have files. Kept minimal on purpose — one
// 404 fails the whole install, and the big GLBs/textures are handled at runtime
// (stale-while-revalidate) instead of bloating install. CDN deps (three/gsap) are
// cross-origin and also cached lazily at runtime so they survive offline.
const SHELL = [
  './',
  'index.html',
  'about.html',
  'app.min.js',
  'app.min.css',
  'manifest.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // Only our own old ones: Startup Cards is on the same domain and shares this storage.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('bonsaibox-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Let the page trigger an immediate takeover after an update (optional hook).
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return; // never cache mutations
  // Shared links and their pictures are a Cloudflare Worker's (workers/share-images).
  if (req.url.startsWith(self.registration.scope + 's/')) return;

  // Navigations (the HTML doc): network-first so a fresh deploy always wins when
  // online; fall back to the cached shell when offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('index.html') || caches.match('./')))
    );
    return;
  }

  // Everything else (JS/CSS/GLB/textures/fonts + CDN deps): stale-while-revalidate.
  // Serve cache instantly when present, refresh the cache in the background so the
  // next load is current. Bounded staleness; never blocks on the network.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          // Cache OK same-origin and opaque cross-origin (CDN) responses.
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

// ── Daily calm reminder (src/calmReminder.js signs up, workers/notify sends) ──
// The Worker's push carries no text: the words are picked here, a different
// line each day. A push that does carry { title, body, tag } shows that instead.
const CALM_LINES = [
  'Your tree is waiting. A few quiet minutes?',
  'The sand is smooth. Come rake a line or two.',
  'A good moment to sit with your bonsai.',
  'Your garden is quiet. Come and look around.',
  'One small cut, one slow breath.',
  'The stones haven\u2019t moved. Come say hello.',
  'Take a minute in the garden today.',
];

function calmLine() {
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  return CALM_LINES[day % CALM_LINES.length];
}

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = {}; }
  event.waitUntil(self.registration.showNotification(data.title || 'BonsaiBox', {
    body: data.body || calmLine(),
    icon: 'assets/img/favicon/android-chrome-192x192.png',
    tag: data.tag || 'daily-calm', // a new one replaces yesterday's if it's still there
    data: { url: data.url || '' },
  }));
});

// A tap brings the game forward, or opens it.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const scope = self.registration.scope;
  const wanted = String(event.notification.data?.url || '');
  const url = wanted.startsWith(scope) ? wanted : scope;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      const open = wins.find((w) => w.url.startsWith(scope));
      return open ? open.focus() : self.clients.openWindow(url);
    })
  );
});
