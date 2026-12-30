// Dosyaları telefonda saklar; oyun internetsiz de açılır. İnternet varsa arka planda tazeler.
const CACHE='bil-bakalim-2';
const FILES=['./','index.html','cards.json','manifest.webmanifest','icons/v2-icon-192.png','icons/v2-icon-512.png',
 ...['lilita-one-latin-400','lilita-one-latin-ext-400','rubik-latin-400','rubik-latin-ext-400','rubik-latin-500','rubik-latin-ext-500','rubik-latin-700','rubik-latin-ext-700'].map(f=>`fonts/${f}-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
// Aynı adreste başka uygulamalar olabilir: yalnızca bu oyunun eski kopyaları silinir.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bil-bakalim-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const old=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(old){e.waitUntil(net.catch(()=>{}));return old}
  return net}))});
