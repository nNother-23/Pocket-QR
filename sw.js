/* Offline support. Own files: network first, so updates arrive. Libraries and fonts: cache first. */
const CACHE='poket-qr-v2';
const OWN=['./','index.html','manifest.webmanifest','icon.svg'];
const LIBS=['https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js','https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);await c.addAll(OWN);await Promise.allSettled(LIBS.map(u=>c.add(u)));await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('poket-qr-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const own=u.origin===location.origin;
  if(!own&&!/^(cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),hit=await c.match(q,{ignoreSearch:own});
    if(!own&&hit)return hit;
    try{const r=await fetch(q);if(r.ok)c.put(q,r.clone());return r}catch(err){if(hit)return hit;throw err}
  })());
});
