const prefix="dbs-cobalt-"+self.registration.scope;
const cacheName=prefix+"vigr21public";
const shell=["./index.html", "./zxing.min.js", "./uk-foods.json", "./food-data.txt", "./axes.webp", "./fjell.webp", "./icon-192.png", "./icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./inter.woff2", "./manifest.json", "./raven.webp", "./ring.png", "./vigr-stave.woff2", "./ship.webp", "./clan0.webp", "./clan1.webp", "./clan2.webp", "./clan3.webp", "./muspelheim.webp", "./asgard.webp", "./niflheim.webp"];
const urls=shell.map(x=>new URL(x,self.registration.scope).href);
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(urls.map(url=>new Request(url,{cache:"reload"})));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET")return;
 const address=new URL(req.url);
 address.search="";address.hash="";
 const page=req.mode==="navigate"&&(address.href===self.registration.scope||address.href===urls[0]);
 if(!page&&!urls.includes(address.href))return;
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 const saved=await cache.match(page?urls[0]:address.href);
 if(saved)return saved;
 try{
 const live=await fetch(req,{cache:"no-cache"});
 if(!live.ok&&saved)return saved;
 if(live.ok&&!live.redirected&&!new URL(req.url).search)await cache.put(page?urls[0]:address.href,live.clone()).catch(()=>{});
 return live;
 }catch(error){if(saved)return saved;throw error}
 })());
});
