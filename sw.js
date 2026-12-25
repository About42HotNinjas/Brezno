// Brezno service worker: works offline, refreshes files in the background.
const C="brezno-v22";
const FILES=["./","index.html","data.js","data2.js","data3.js","besede-q.js","besede.txt","slovar/crkovalnik.js","slovar/sl.aff","slovar/sl.dic","model/model.js","model/znanje.txt","model/znana.bin","model/igra.txt","model/prevodi.txt","model/razlage.txt","model/pogovorno.txt","sprites.js","manifest.webmanifest","ribica-192.png","ribica-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin)c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
