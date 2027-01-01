const CACHE = "icam-f62ec69315";
const FILES = ["./", "cours/week1.html", "cours/week2.html", "cours/week4.html", "cours/week6.html", "fiches/week1.html", "fiches/week2.html", "fiches/week4.html", "fiches/week6.html", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "quiz/index.html", "quiz/questions/week1.js", "quiz/questions/week2.js", "quiz/questions/week4.js", "quiz/questions/week6.js", "theme.css", "theme.js"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("icam-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
