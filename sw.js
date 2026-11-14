// Kill-switch service worker.
//
// Earlier versions of this site registered a service worker that cached an
// app shell (/onboarding.html). That flow is retired — the app now lives at
// app.vennflat.site — but browsers that installed the old worker keep running
// it until a new sw.js is served. Deleting this file would NOT unregister it,
// so this stub takes over, drops every cache and removes itself.

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
