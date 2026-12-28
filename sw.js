/* Service worker pro Fakt dne · Tělo a pohyb (v8).
   HTML, CSS, JS a data/facts.js: nejdřív síť, při výpadku uložená kopie.
   Obrázky images/*.webp, ikony a písma: nejdřív uložená kopie, pak síť. */
"use strict";

var CACHE = "fakt-dne-v8";
var ZAKLAD = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./data/facts.js",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(ZAKLAD.map(function (url) {
        return cache.add(new Request(url, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf("fakt-dne-") === 0 && k !== CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function jeStaticky(url) {
  if (url.origin === self.location.origin) {
    return /\/images\/[^/]+\.webp$/.test(url.pathname) ||
      /\/(favicon\.svg|apple-touch-icon\.png|images\/icon-512\.png)$/.test(url.pathname);
  }
  return url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
}

function lzeUlozit(response) {
  return response && (response.ok || response.type === "opaque");
}

function nejdrivKopie(request) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(request).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        if (lzeUlozit(response)) cache.put(request, response.clone());
        return response;
      });
    });
  });
}

function nejdrivSit(request) {
  return caches.open(CACHE).then(function (cache) {
    return fetch(request).then(function (response) {
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    }).catch(function () {
      return cache.match(request, { ignoreSearch: request.mode === "navigate" }).then(function (hit) {
        if (hit) return hit;
        if (request.mode === "navigate") {
          return cache.match("./index.html").then(function (home) {
            return home || cache.match("./");
          }).then(function (home) {
            return home || Response.error();
          });
        }
        return Response.error();
      });
    });
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin &&
      url.hostname !== "fonts.googleapis.com" &&
      url.hostname !== "fonts.gstatic.com") return;
  if (jeStaticky(url)) {
    event.respondWith(nejdrivKopie(request));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(nejdrivSit(request));
  }
});
