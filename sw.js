const C='italstina-v11';
const FILES=['./','index.html','lessons.json','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('italstina-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Jen vlastní soubory aplikace: síť napřed (bez HTTP mezipaměti), bez internetu z uložené kopie.
// Cizí adresy (rozpoznávání řeči, písma) nechává prohlížeči.
self.addEventListener('fetch',e=>{const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r})
    .catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||(req.mode==='navigate'?caches.match('index.html'):Response.error()))))});
