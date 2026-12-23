// Offline: primero internet (para ver siempre las últimas compus), sin conexión la copia guardada.
// Avisos: GitHub Actions manda un push {title, body, id} cada vez que entra una compu nueva.
const CACHE = 'compus-v2';
const FILES = ['./', 'index.html', 'app.js', 'data/compus.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    try {
      const r = await fetch(e.request, { cache: 'no-cache' });
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch {
      return (await c.match(e.request, { ignoreSearch: true })) || Response.error();
    }
  }));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || 'Nueva compu cargada', {
    body: d.body || 'Abrí el ranking para verla.', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.id || 'compu', data: d,
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = './' + (e.notification.data?.id ? '#ficha=' + e.notification.data.id : '');
  e.waitUntil(clients.matchAll({ type: 'window' }).then(ws => ws[0] ? ws[0].navigate(url).then(w => w.focus()) : clients.openWindow(url)));
});
