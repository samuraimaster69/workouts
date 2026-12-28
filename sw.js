const V='workouts-8d14974c',F=['./','font.woff2','manifest.webmanifest','icon-180.png','icon-192.png','scare-clown.jpg','scare-cookie.jpg','scare-doll.jpg','scare-ghost.jpg','scare-skull.jpg','scare-spider.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('workouts-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r)).then(m=>m||fetch(r)))});
