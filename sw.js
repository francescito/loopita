// Keeps Loopita working with no connection. Online, visitors always get the newest page; offline, the last one they had.
const KEEP='loopita-61c4f813', FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(KEEP).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('loopita-')&&x!==KEEP).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(KEEP).then(k=>k.put(e.request.mode==='navigate'?'./':e.request,c)); } return r; }).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request))); });
