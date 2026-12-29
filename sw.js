const C='mh-v1',PDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png']);await c.add(PDF).catch(()=>{})}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mh-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const keep=res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
if(r.mode==='navigate')e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)))});
