const CACHE='ma-promo-pwa-3.0.16-v2';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ma-promo-pwa-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'){const u=new URL(r.url), root=new URL(self.registration.scope), index=new URL('./index.html',root);if(u.pathname!==root.pathname&&u.pathname!==index.pathname)return;e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(v=>v||fetch(r)));return;}if(ASSETS.some(a=>new URL(a,self.registration.scope).href===r.url))e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(v=>v||fetch(r)));});
self.addEventListener('message',e=>{if(e.data==='ACTIVATE_UPDATE')self.skipWaiting();});
