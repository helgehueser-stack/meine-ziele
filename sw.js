// Hält die App ohne Internet bereit. Bei Internet kommt die neueste Fassung.
const V='ziele-1d3682f9dc',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/dm-sans-latin-400-normal.woff2", "fonts/dm-sans-latin-500-normal.woff2", "fonts/dm-sans-latin-600-normal.woff2", "fonts/dm-sans-latin-700-normal.woff2", "bilder/vis.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ziele-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
  if(r.mode=='navigate')e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}).then(a=>{if(!a.ok)throw 0;if(!r.url.includes('symbol.html')){const c=a.clone();e.waitUntil(caches.open(V).then(k=>k.put('./',c)))}return a}),new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>caches.match('./')));
  // Die Texterkennung ist groß und kommt erst beim ersten Buchfoto dazu, danach auch ohne Internet
  else e.respondWith(caches.match(r).then(a=>a||fetch(r).then(n=>{if(n.ok&&r.url.includes('/ocr/')){const c=n.clone();e.waitUntil(caches.open('ocr-1').then(k=>k.put(r,c)))}return n})))});
