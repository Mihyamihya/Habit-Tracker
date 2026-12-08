self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.open('habits').then(function (cache) {
      return fetch(event.request)
        .then(function (antwort) {
          if (antwort.ok) cache.put(event.request, antwort.clone());
          return antwort;
        })
        .catch(function () { return cache.match(event.request); });
    })
  );
});
