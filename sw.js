const CACHE="campusmarket-v2";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
// Réseau d'abord, copie enregistrée si la connexion manque
self.addEventListener("fetch",e=>{
  const url=new URL(e.request.url);
  const mine=url.origin===location.origin,lib=/cdn\.jsdelivr\.net|unpkg\.com|fonts\./.test(url.host);
  if(e.request.method!=="GET"||!(mine||lib))return;
  e.respondWith(fetch(e.request,mine?{cache:"no-cache"}:undefined).then(r=>{
    if(r.ok||r.type==="opaque"){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:mine})));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("./")));
});
