// ==========================================================================
// SERVICE WORKER - Offline fallback only (network-first, 26 Dec 2026)
// Pehle cache-first tha aur CACHE_NAME kabhi badla nahi, isliye purane
// visitors ko hamesha purani site dikhti thi aur naye fixes nahi milte the.
// Ab: hamesha network se fresh, cache sirf offline fallback ke liye.
// ==========================================================================

const CACHE_NAME = 'pk-portfolio-v3';
const OFFLINE_URL = './offline.html';

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.add(OFFLINE_URL))
            .catch(() => {})
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => Promise.all(
            cacheNames
                .filter((name) => name !== CACHE_NAME)
                .map((name) => caches.delete(name))
        ))
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    event.respondWith(
        fetch(event.request)
            .then((networkResponse) => {
                if (event.request.url.startsWith(self.location.origin) && networkResponse.ok) {
                    const copy = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
                }
                return networkResponse;
            })
            .catch(async () => {
                const cached = await caches.match(event.request);
                if (cached) return cached;
                if (event.request.mode === 'navigate') {
                    return caches.match(OFFLINE_URL);
                }
                return Response.error();
            })
    );
});
