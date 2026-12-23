const C='immoshare-app-6',L=['/app/dieburger','/app/dieburger/app.css','/app/dieburger/app.js?v=2','/app/dieburger/icon-192.png','/haus-v4/stil.css','/dieburger-v1/stil70.css','/dieburger-v1/geo.js','/dieburger-v1/modell.js?v=2','/dieburger-v1/viewer.js','/dieburger-v1/seite.js','/dieburger-v1/bewerbung.js?v=2','/dieburger-v1/umgebung.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.startsWith('immoshare-app-')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.pathname.startsWith('/app/dieburger')){const k=r.clone();caches.open(C).then(c=>c.put('/app/dieburger',k))}return r}).catch(()=>caches.match('/app/dieburger')));return}
 e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})))});
