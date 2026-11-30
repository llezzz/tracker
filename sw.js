/* Личный трекер — кэш приложения, чтобы открывалось мгновенно и без сети.
   При обновлении файлов поменяй CACHE (например, tracker-v18). */
var CACHE = 'tracker-v33';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './docker-one.woff', './igra-sans.woff', './me-jacket.png', './me-stripes.png', './me-hoodie.png', './me-coat.png', './me-bomber.png', './me-laugh.png', './me-p-chill.png', './me-p-smile.png', './me-p-wow.png', './me-p-sad.png', './me-p-grumpy.png', './me-p-laugh.png', './me-idle.png', './me-m-studio.png', './me-m-sing.png', './me-m-listen.png', './me-c-player.png', './me-c-talk.png', './me-c-ready.png', './me-blazer.png', './me-trench.png', './me-puffer.png', './me-vest.png', './me-sweater.png', './me-knit.png', './bank-kaspi.png', './bank-halyk.png', './bank-freedom.png', './bank-homecredit.png', './bank-forte.png', './bank-bcc.png', './bank-otbasy.png', './bank-bereke.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) c.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
