// saves a copy so the app opens offline; uses the newest version when online
const NAME='kanoodle-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(['./','index.html','icon.png'])));});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(NAME).then(c=>c.put(e.request,copy));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));});
