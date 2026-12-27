const CACHE_NAME = 'telugu-bible-v91';
const AUDIO_CACHE_NAME = 'telugu-bible-audio-v1';
const APP_SHELL = [
  './',
  './index.html',
  './app.js',
  './manifest.json',
  './manifest-en.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './styles.css',
  './daily-verses.json',
  './chapter-summaries.json'
];

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== AUDIO_CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Skip Firebase/Firestore real-time API and Tesseract OCR model CDN requests
  if (url.hostname.includes('firestore.googleapis.com') || url.hostname.includes('identitytoolkit.googleapis.com') || url.hostname.includes('securetoken.googleapis.com') || url.hostname.includes('cdn.jsdelivr.net')) {
    return;
  }

  // Offline-saved chapter audio MP3s (Wordproject): cache-first from dedicated persistent audio cache
  if (url.hostname === 'audio.wordproject.org') {
    event.respondWith(
      caches.open(AUDIO_CACHE_NAME).then((audioCache) =>
        audioCache.match(request.url).then((cached) => cached || fetch(request))
      )
    );
    return;
  }

  // Same-origin HTML navigation & app.js: network-first so updates appear immediately, fallback to cache offline
  if (url.origin === self.location.origin && (request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/app.js') || url.pathname === '/')) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Same-origin static assets (CSS, images, manifest): cache-first, fallback to network
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // External fonts, scripture JSON, and Cloudinary images: stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

// ==================== WEB PUSH NOTIFICATIONS (FCM) ====================
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (e) {
    payload = { notification: { title: '✨ నేటి వాక్యము', body: event.data ? event.data.text() : '' } };
  }
  const notif = payload.notification || {};
  const data = payload.data || {};
  const title = notif.title || data.title || '✨ నేటి వాక్యము';
  const body = notif.body || data.body || 'దేవుని వాక్యము ఈ రోజు మీతో ఉన్నది.';
  const options = {
    body,
    icon: notif.icon || './icon-192.png',
    badge: './icon-192.png',
    tag: data.tag || 'telugu-bible-daily-verse',
    data: { url: data.url || './' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsArr) => {
      for (const client of clientsArr) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
