const CACHE = 'masareefi-v5';
const ASSETS = ['./','./index.html','./styles.css?v=4','./app.js?v=4','./manifest.webmanifest',
  './icon-180.png','./icon-192.png','./icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(()=>{}).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, {ignoreSearch:true});
    const net = fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (hit) { net.catch(()=>{}); return hit; }
    const res = await net;
    if (res) return res;
    const shell = await cache.match('./index.html');
    return shell || new Response('غير متصل', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
  })());
});
