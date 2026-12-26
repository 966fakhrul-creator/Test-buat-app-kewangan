// Online: always the newest page. Offline: the last saved copy. Records are never touched here.
const C='duit-harian-v1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('duit-harian-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),page=r.mode==='navigate';
  if(r.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
  const key=page?new URL('./',self.registration.scope).href:r;
  e.respondWith(fetch(r,page?{cache:'no-cache'}:{}).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)))}return x})
    .catch(async()=>(await caches.match(key))||Response.error()));
});
