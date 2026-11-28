const C='deskbuddy-v3';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||u.includes('api.open-meteo.com'))return;
 const yerel=u.startsWith(self.location.origin);
 // kendi dosyalarımız: önce internet (güncel kalsın), yoksa önbellek. CDN dosyaları: önce önbellek.
 e.respondWith(yerel?fetch(u,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.match(e.request))
  :caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(e.request,k));}return res;})));});
