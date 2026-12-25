const V='leon-v4';
const FILES=['./','index.html','app.js','style.css','manifest.json','icons/logo.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('leon-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Primero la red (para recibir cambios); si no hay internet, la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));}return r;});
  const saved=()=>caches.match(e.request,{ignoreSearch:true});
  // Con señal mala no se queda esperando: a los 3 segundos usa la copia guardada.
  const slow=new Promise(res=>setTimeout(res,3000)).then(saved).then(r=>r||net);
  e.respondWith(Promise.race([net,slow]).catch(saved));
});
