const CACHE = 'creatives-quill-v10rc1-hotfix1';
const ROOT = self.registration.scope;
const FILES = ['index.html','engine.js','manifest.webmanifest','icon-192.png','icon-512.png'].map(p => new URL(p, ROOT).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(url => new Request(url,{cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method !== 'GET' || !req.url.startsWith(ROOT)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? FILES[0] : req;
    try {
      const hit = await cache.match(key);
      if(hit) return hit;
    } catch (_) {}
    try { return await fetch(req); } catch (_) {
      return new Response('The Creatives Quill is temporarily unavailable. Please reconnect and reopen.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
