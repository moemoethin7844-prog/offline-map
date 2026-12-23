const C='app-v2',B='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const F=['./','index.html',B+'leaflet.css',B+'leaflet.js'].map(u=>new URL(u,self.location).href);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{if(!F.includes(e.request.url))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
