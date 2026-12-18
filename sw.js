// Macht die App offline nutzbar. Zeigt die gespeicherte Fassung und holt Neues im Hintergrund.
const C='habits-v2',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('habits-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  const net=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(m=>m||net));
});
