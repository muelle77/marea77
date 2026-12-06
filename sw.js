// La app se mudó a /muelle77/. Este service worker se retira y lleva a la nueva dirección.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(self.registration.unregister()
    .then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (cs) { cs.forEach(function (c) { c.navigate('https://muelle77.github.io/muelle77/' + new URL(c.url).hash); }); }));
});
