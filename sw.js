/* Horta 4.0. Guarda só a tela do app; plantas e fotos vêm sempre da nuvem. */
const CX='horta-4.0',TELA=['./','manifest.webmanifest','icone-192.png','luz-evolucao.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CX).then(c=>c.addAll(TELA)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('horta-')&&x!==CX).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(CX).then(k=>k.put(r.mode==='navigate'?'./':r,c)))}return x})
    .catch(()=>caches.match(r.mode==='navigate'?'./':r).then(x=>x||Response.error())));
});
