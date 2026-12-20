// Service worker mínimo: rede primeiro, para o jogo sempre abrir
// na versão mais nova; cache só como reserva sem internet.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
