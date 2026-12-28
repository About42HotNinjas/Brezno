// Brezno service worker: works offline, refreshes files in the background.
const C="brezno-v29",BIG="brezno-mreza-2";
const FILES=["./","index.html","data.js","data2.js","data3.js","besede-q.js","lestvica-config.js","nostr.js","besede.txt","slovar/crkovalnik.js","slovar/sl.aff","slovar/sl.dic","model/model.js","model/znanje.txt","model/znana.bin","model/igra.txt","model/prevodi.txt","model/razlage.txt","model/pogovorno.txt","sprites.js","manifest.webmanifest","ribica-192.png","ribica-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==BIG).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(/\/model\/(mreza\/|ort\/|mreza\.js)/.test(e.request.url)){e.respondWith(caches.open(BIG).then(async c=>(await c.match(e.request))||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r})));return}
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin)c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
