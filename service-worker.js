// Retire the legacy offline page cache. Reservation data is not stored here.
self.addEventListener("install", event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    await caches.delete("roberts-comfort-food-host-stand-v1");
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
// No fetch handler: requests use the network instead of stale cached pages.
