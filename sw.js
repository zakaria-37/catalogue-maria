// Cache hors ligne : le catalogue reste consultable même si le réseau de la foire est faible.
// Changez la version à chaque grosse mise à jour pour forcer le rafraîchissement.
const VERSION = "mb-v38";
const CORE = [
  "./", "index.html", "produit.html",
  "assets/css/style.css", "assets/js/config.js", "assets/js/app.js",
  "data/products.json", "images/logo.svg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Vidéos locales : laisser le navigateur gérer le streaming (requêtes Range)
  if (req.headers.has("range")) return;

  const isData = req.mode === "navigate" || req.url.includes("/data/") || req.url.endsWith(".js") || req.url.endsWith(".css");
  if (isData) {
    // Réseau d'abord (contenu à jour), cache en secours
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" })));
  } else {
    // Images : cache d'abord (rapide)
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
