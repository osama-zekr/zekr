const SHELL = 'zekr-shell-v1';
const DATA = 'zekr-data-v1';

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(SHELL)
            .then((cache) => cache.addAll(['./', './index.html', './manifest.webmanifest']))
            .catch(() => undefined)
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== SHELL && key !== DATA).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);

    if (url.hostname === 'api.aladhan.com') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(DATA).then((cache) => cache.put(request, copy)).catch(() => undefined);
                    return response;
                })
                .catch(() => caches.match(request).then((hit) => hit || Response.error()))
        );
        return;
    }

    if (url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(SHELL).then((cache) => cache.put('./index.html', copy)).catch(() => undefined);
                    return response;
                })
                .catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
        );
        return;
    }

    event.respondWith(
        caches.match(request).then((hit) => {
            if (hit) return hit;
            return fetch(request).then((response) => {
                const copy = response.clone();
                caches.open(SHELL).then((cache) => cache.put(request, copy)).catch(() => undefined);
                return response;
            });
        })
    );
});
