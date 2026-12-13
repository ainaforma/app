// Replaces the old app's service worker at mandritsara.github.io/anesthesie/sw.js.
// Installed copies check this file when they are online; this version takes over at once, deletes every
// cache the old app made, unregisters itself and reloads open pages, which then load index.html from the
// network: the "L'application a déménagé" page that sends users to https://ainaforma.org/mandritsara/.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(function (c) { c.navigate(c.url); });
  })());
});
