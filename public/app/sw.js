const C='immoshare-app-4',L=['/app/die-70','/app/die-70/app.css','/app/die-70/app.js','/app/die-70/icon-192.png','/haus-v4/stil.css','/die-70-v1/stil70.css','/die-70-v1/geo.js','/die-70-v1/modell.js','/die-70-v1/viewer.js','/die-70-v1/seite.js','/die-70-v1/bewerbung.js','/die-70-v1/umgebung.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.startsWith('immoshare-app-')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.pathname.startsWith('/app/die-70')){const k=r.clone();caches.open(C).then(c=>c.put('/app/die-70',k))}return r}).catch(()=>caches.match('/app/die-70')));return}
 e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})))});
