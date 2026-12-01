const V="isfb-v1",SHELL=["./","index.html","manifest.json","firebase-config.js","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.pathname.startsWith("/__/"))return;
 const ok=u.origin===location.origin||["www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname);
 if(!ok)return;
 e.respondWith(caches.open(V).then(async c=>{
  const m=await c.match(r);
  const f=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>m);
  return m||f}))});
