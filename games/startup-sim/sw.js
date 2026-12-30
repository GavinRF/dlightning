// Service worker SOURCE. build-html.mjs fills in the __PLACEHOLDERS__ and writes dist/sw.js,
// so local dev never has one. js/game/install.js registers it.
//
// Two caches: the page and its bundles, replaced on every release, and the art and sounds,
// kept between releases. The art is saved as it's seen; the installed app asks for the rest
// ('save-art'), so it can be played offline.
//
// BonsaiBox is on the same domain and shares this cache storage: only touch names that
// start with PREFIX.

const PREFIX = 'startup-cards-';
const SHELL_CACHE = PREFIX + '8d6be771b0';
const ART_CACHE = PREFIX + 'art';
const NOTE_CACHE = PREFIX + 'note'; // who left the player a message (js/game/away.js)
const SHELL = ["./","manifest.webmanifest","css/bundle.min.css?v=534d4d74b8","js/bundle.min.js?v=e3612083dd"];
const LIBRARIES = ["https://code.jquery.com/jquery-3.7.1.min.js","https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"]; // jQuery and Chart.js, from their CDNs
const ART = ["img/favicons/android-chrome-192x192.png","img/favicons/android-chrome-512x512.png","img/favicons/apple-touch-icon.png","img/favicons/favicon-16x16.png","img/favicons/favicon-32x32.png","img/icon.png","img/noise-texture.png","img/startupcards-icon.png","img/startupcards-wordmark.png","sounds/chime.mp3","sounds/coin.mp3","sounds/deal-1.mp3","sounds/deal-2.mp3","sounds/deal-3.mp3","sounds/deal-4.mp3","sounds/deal-5.mp3","sounds/fanfare.mp3","sounds/flip-1.mp3","sounds/flip-2.mp3","sounds/flip-3.mp3","sounds/flip-4.mp3","sounds/gameOver.mp3","sounds/layoff.mp3","sounds/message.mp3","sounds/opportunity.mp3","sounds/party.mp3","sounds/shuffle.mp3","sounds/swipeAdd.mp3","sounds/swipeSkip-1.mp3","sounds/swipeSkip-2.mp3","sounds/swipeSkip-3.mp3","sounds/thud.mp3","svg/3d-modeling-animate.svg","svg/500-internal-server-error-animate.svg","svg/active-support-animate.svg","svg/add-user-animate.svg","svg/address-animate.svg","svg/advanced-customization-animate.svg","svg/agreement-animate.svg","svg/agreement-gold-animate.svg","svg/airport-runway-animate.svg","svg/airport-terminal-animate.svg","svg/analyze-animate.svg","svg/anti-war-protest-animate.svg","svg/app-data-animate.svg","svg/appreciation-animate.svg","svg/back-to-back-animate.svg","svg/bankruptcy-animate.svg","svg/blog-post-animate.svg","svg/brand-loyalty-animate.svg","svg/bridge-construction-animate.svg","svg/broken-light-bulb-animate.svg","svg/bug-fixing-animate.svg","svg/building-blocks-animate.svg","svg/business-deal-animate.svg","svg/business-decisions-animate.svg","svg/business-ethics-animate.svg","svg/business-growth-animate.svg","svg/call-center-animate.svg","svg/celebration-animate.svg","svg/certification-animate.svg","svg/challenge-animate.svg","svg/charity-animate.svg","svg/checking-boxes-animate.svg","svg/cloud-hosting-animate.svg","svg/co-workers-animate.svg","svg/code-review-animate.svg","svg/coding-animate.svg","svg/cohort-analysis-animate.svg","svg/compost-cycle-animate.svg","svg/conference-animate.svg","svg/connecting-teams-animate.svg","svg/consent-animate.svg","svg/control-panel-animate.svg","svg/copyright-animate.svg","svg/credit-card-payment-animate.svg","svg/customer-survey-animate.svg","svg/cyber-bullying-animate.svg","svg/dark-analytics-animate.svg","svg/data-processing-animate.svg","svg/date-picker-animate.svg","svg/deconstructed-animate.svg","svg/design-team-animate.svg","svg/disabled-winner-animate.svg","svg/discount-animate.svg","svg/emails-animate.svg","svg/empty-animate.svg","svg/end-of-workday-animate.svg","svg/enter-otp-animate.svg","svg/environmental-audit-animate.svg","svg/fast-car-animate.svg","svg/features-overview-animate.svg","svg/feedback-animate.svg","svg/finance-animate.svg","svg/fine-animate.svg","svg/floating-animate.svg","svg/floating-in-water-animate.svg","svg/flood-animate.svg","svg/flying-around-the-world-animate.svg","svg/follow-the-leader-animate.svg","svg/followers-animate.svg","svg/forming-team-leadership-animate.svg","svg/get-in-touch-animate.svg","svg/global-warming-animate.svg","svg/globalization-animate.svg","svg/going-up-animate.svg","svg/good-team-animate.svg","svg/group-chat-animate.svg","svg/group-photo-animate.svg","svg/growth-curve-animate.svg","svg/hacker-animate.svg","svg/happy-announcement-animate.svg","svg/helping-a-partner-animate.svg","svg/hidden-animate.svg","svg/hired-animate.svg","svg/hiring-animate.svg","svg/hospital-bed-animate.svg","svg/in-no-time-animate.svg","svg/influencer-animate.svg","svg/instruction-manual-animate.svg","svg/insurance-animate.svg","svg/interaction-design-animate.svg","svg/international-trade-animate.svg","svg/investment-data-animate.svg","svg/invoice-animate.svg","svg/job-hunt-animate.svg","svg/lack-of-leadership-animate.svg","svg/lantern-animate.svg","svg/launching-animate.svg","svg/law-firm-animate.svg","svg/lawyer-animate.svg","svg/live-collaboration-animate.svg","svg/load-more-animate.svg","svg/loading-animate.svg","svg/logistics-animate.svg","svg/make-it-rain-animate.svg","svg/manufacturing-process-animate.svg","svg/market-launch-animate.svg","svg/meditation-animate.svg","svg/messages-animate.svg","svg/messages/buyer.svg","svg/messages/customer.svg","svg/messages/face-1.svg","svg/messages/face-10.svg","svg/messages/face-11.svg","svg/messages/face-12.svg","svg/messages/face-13.svg","svg/messages/face-14.svg","svg/messages/face-15.svg","svg/messages/face-16.svg","svg/messages/face-2.svg","svg/messages/face-3.svg","svg/messages/face-4.svg","svg/messages/face-5.svg","svg/messages/face-6.svg","svg/messages/face-7.svg","svg/messages/face-8.svg","svg/messages/face-9.svg","svg/messages/investor.svg","svg/messages/mentor.svg","svg/messages/peer.svg","svg/messages/reporter.svg","svg/messages/team-1.svg","svg/messages/team-10.svg","svg/messages/team-11.svg","svg/messages/team-12.svg","svg/messages/team-13.svg","svg/messages/team-14.svg","svg/messages/team-15.svg","svg/messages/team-16.svg","svg/messages/team-2.svg","svg/messages/team-3.svg","svg/messages/team-4.svg","svg/messages/team-5.svg","svg/messages/team-6.svg","svg/messages/team-7.svg","svg/messages/team-8.svg","svg/messages/team-9.svg","svg/messages/uncle.svg","svg/messaging-fun-animate.svg","svg/messenger-animate.svg","svg/milestones-of-business-projects-animate.svg","svg/mission-impossible-animate.svg","svg/mobile-login-animate.svg","svg/mobile-marketing-animate.svg","svg/mobile-payments-animate.svg","svg/mobile-wireframe-animate.svg","svg/money-stress-animate.svg","svg/my-answer-animate.svg","svg/natural-resource-depletion-animate.svg","svg/newsletter-animate.svg","svg/no-data-animate.svg","svg/obligations-animate.svg","svg/office-management-animate.svg","svg/online-article-animate.svg","svg/online-consulting-animate.svg","svg/online-games-addiction-animate.svg","svg/online-review-animate.svg","svg/online-world-animate.svg","svg/open-source-animate.svg","svg/operating-system-upgrade-B-animate.svg","svg/operating-system-upgrade-animate.svg","svg/oversight-animate.svg","svg/overwhelmed-animate.svg","svg/paid-idea-animate.svg","svg/payment-information-animate.svg","svg/personal-data-animate.svg","svg/personal-growth-animate.svg","svg/phishing-account-animate.svg","svg/podcast-animate.svg","svg/podcast-audience-animate.svg","svg/pop-up-animate.svg","svg/presentation-animate.svg","svg/price-animate.svg","svg/printed-circuit-board-animate.svg","svg/product-iteration-animate.svg","svg/product-presentation-animate-copy.svg","svg/product-tour-animate.svg","svg/programmer-animate.svg","svg/progresive-app-animate.svg","svg/projections-animate.svg","svg/prosecutor-O-animate.svg","svg/prosecutor-animate.svg","svg/prototyping-process-animate.svg","svg/public-talk-animate.svg","svg/qa-engineers-animate.svg","svg/quitting-a-job-animate.svg","svg/react-animate.svg","svg/real-time-sync-animate.svg","svg/rebranding-animate.svg","svg/relaxation-animate.svg","svg/remote-team-animate.svg","svg/research-paper-animate.svg","svg/resume-folder-animate.svg","svg/robotics-animate.svg","svg/save-the-earth-animate.svg","svg/scrum-board-animate.svg","svg/scrum-method-animate.svg","svg/security-on-animate.svg","svg/segmentation-animate.svg","svg/select-animate.svg","svg/selecting-team-animate.svg","svg/seo-analytics-team-animate.svg","svg/server-animate.svg","svg/server-challenge-animate.svg","svg/setup-wizard-animate.svg","svg/shared-goals-animate.svg","svg/sleep-analysis-animate.svg","svg/smart-home-animate.svg","svg/social-dashboard-animate.svg","svg/startupCards-light.svg","svg/startupCards.svg","svg/static-website-animate.svg","svg/stress-animate.svg","svg/student-stress-animate.svg","svg/subscriber-animate.svg","svg/subscriber-gold-animate.svg","svg/swot-analysis-animate.svg","svg/team-spirit-animate.svg","svg/timeline-animate.svg","svg/track-cycling-animate.svg","svg/tv-show-animate.svg","svg/upvote-animate.svg","svg/usability-testing-animate.svg","svg/user-flow-animate.svg","svg/vault-animate.svg","svg/video-files-animate.svg","svg/videographer-animate.svg","svg/virtual-reality-animate.svg","svg/visual-data-animate.svg","svg/voice-control-animate.svg","svg/volunteering-animate.svg","svg/watch-app-animate.svg","svg/web-devices-animate.svg","svg/website-setup-animate.svg","svg/wind-turbine-animate.svg","svg/window-shopping-animate.svg","svg/windows-animate.svg","svg/winners-animate.svg","svg/work-chat-animate.svg","svg/working-late-animate.svg","svg/world-animate.svg"];

const scoped = (path) => new URL(path, self.registration.scope).href;
const PAGES = [scoped('./'), scoped('index.html')];
const ART_FOLDERS = ['svg/', 'img/', 'sounds/'].map(scoped);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // no-cache: the browser may still hold the last release's page
    await cache.addAll(SHELL.map((path) => new Request(scoped(path), { cache: 'no-cache' })));
    // A CDN having a bad moment shouldn't stop the install: they're saved on the next visit.
    await Promise.allSettled(LIBRARIES.map((url) => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(PREFIX) && name !== SHELL_CACHE && name !== ART_CACHE && name !== NOTE_CACHE)
      .map((name) => caches.delete(name)));
    // Art that's no longer in the game
    const art = await caches.open(ART_CACHE);
    const wanted = new Set(ART.map(scoped));
    const saved = await art.keys();
    await Promise.all(saved.filter((req) => !wanted.has(req.url)).map((req) => art.delete(req)));
    await self.clients.claim();
  })());
});

async function save(cacheName, key, response) {
  try {
    const cache = await caches.open(cacheName);
    await cache.put(key, response);
  } catch (e) { /* storage full: carry on without it */ }
}

// The page: the network first, so a new release always wins, and the saved one offline.
async function page(event) {
  try {
    const response = await fetch(event.request);
    if (response.ok) event.waitUntil(save(SHELL_CACHE, PAGES[0], response.clone()));
    return response;
  } catch (e) {
    return (await caches.match(PAGES[0])) || Response.error();
  }
}

// Bundles and libraries carry their version in the address, so a saved one is never old.
async function versioned(event) {
  const saved = await caches.match(event.request);
  if (saved) return saved;
  const response = await fetch(event.request);
  if (response.ok || response.type === 'opaque') {
    event.waitUntil(save(SHELL_CACHE, event.request, response.clone()));
  }
  return response;
}

// Art and sounds: the saved one right away, and a fresh copy for next time.
async function art(event) {
  const saved = await caches.match(event.request);
  const fresh = fetch(event.request).then((response) => {
    if (response.status === 200) event.waitUntil(save(ART_CACHE, event.request, response.clone()));
    return response;
  });
  if (!saved) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return saved;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = req.url.split(/[?#]/)[0];
  if (req.mode === 'navigate') {
    if (PAGES.includes(url)) event.respondWith(page(event));
  } else if (LIBRARIES.includes(url) || SHELL.some((path) => scoped(path) === req.url)) {
    event.respondWith(versioned(event));
  } else if (ART_FOLDERS.some((folder) => url.startsWith(folder))) {
    event.respondWith(art(event));
  }
});

// The rest of the art, a few files at a time. If the browser stops this partway, the next
// launch picks up where it left off.
async function saveArt() {
  const cache = await caches.open(ART_CACHE);
  const have = new Set((await cache.keys()).map((req) => req.url));
  const missing = ART.map(scoped).filter((url) => !have.has(url));
  while (missing.length) {
    const results = await Promise.allSettled(missing.splice(0, 6).map((url) => cache.add(url)));
    if (results.every((r) => r.status === 'rejected')) return; // offline, or no room left
  }
}

self.addEventListener('message', (event) => {
  if (event.data === 'save-art') event.waitUntil(saveArt());
});

// ── Daily reminder (js/game/reminder.js signs up, BonsaiBox's workers/notify sends) ──
// The push is empty, so the words are picked here: whoever wrote while the player was away,
// if there's a message waiting, and otherwise a different line each day from Dana.
const REMINDER_LINES = [
  'How\u2019s the business today? Come and show me.',
  'Got a few minutes? There\u2019s a decision waiting for you.',
  'I put money in for this. Come and check in!',
  'Your company won\u2019t run itself. Got a minute?',
  'Good founders show up. See you in there?',
  'One good decision today. That\u2019s all it takes.',
  'What\u2019s your next move? I\u2019m curious.',
];

// The message waiting in the game, or null. Already played today: it only arrives tomorrow.
async function awayNote(today) {
  try {
    const saved = await (await caches.open(NOTE_CACHE)).match(scoped('away-note.json'));
    const note = saved && await saved.json();
    return note && note.day !== today ? note : null;
  } catch (e) {
    return null;
  }
}

self.addEventListener('push', (event) => {
  event.waitUntil((async () => {
    const now = Date.now() - new Date().getTimezoneOffset() * 60000; // the player's own clock
    const day = Math.floor(now / 86400000);
    const note = await awayNote(new Date(now).toISOString().slice(0, 10));
    await self.registration.showNotification(note ? note.title : 'Dana Whitfield', {
      body: note ? note.body : REMINDER_LINES[day % REMINDER_LINES.length],
      icon: scoped('img/favicons/android-chrome-192x192.png'),
      tag: 'daily-check-in', // replaces yesterday's if it's still there
    });
  })());
});

// A tap brings the game forward, or opens it.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = windows.find((w) => w.url.startsWith(self.registration.scope));
    return open ? open.focus() : self.clients.openWindow(self.registration.scope);
  })());
});
