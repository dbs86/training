const prefix="dbs-cobalt-"+self.registration.scope;
const cacheName=prefix+"vigr44private";
const shell=["./index.html","./day62-0.webp","./day62-1.webp","./day62-2.webp","./day62-3.webp","./day62-4.webp","./day62-5.webp","./phase40-0.webp","./phase40-1.webp","./phase40-2.webp","./phase40-3.webp","./phase40-4.webp","./phase40-5.webp","./phase40-6.webp","./phase40-7.webp", "./halls31.webp", "./hall.webp", "./hall-icons.webp", "./evo0.webp", "./evo1.webp", "./evo2.webp", "./evo3.webp", "./evo4.webp", "./evo5.webp", "./evo6.webp", "./evo7.webp", "./zxing.min.js", "./uk-foods.json", "./food-data.txt", "./arms.webp", "./axes.webp", "./conditioning.webp", "./fjell.webp", "./full.webp", "./icon-192.png", "./icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./inter.woff2", "./legs.webp", "./manifest.json", "./pull.webp", "./push.webp", "./raven.webp", "./recovery.webp", "./rest.webp", "./ring.png", "./vigr-stave.woff2", "./ship.webp", "./clan0.webp", "./clan1.webp", "./clan2.webp", "./clan3.webp", "./muspelheim.webp", "./asgard.webp", "./niflheim.webp", "./muspelheim-push.webp", "./muspelheim-pull.webp", "./muspelheim-legs.webp", "./muspelheim-arms.webp", "./muspelheim-full.webp", "./muspelheim-conditioning.webp", "./muspelheim-rest.webp", "./muspelheim-recovery.webp", "./asgard-push.webp", "./asgard-pull.webp", "./asgard-legs.webp", "./asgard-arms.webp", "./asgard-full.webp", "./asgard-conditioning.webp", "./asgard-rest.webp", "./asgard-recovery.webp", "./niflheim-push.webp", "./niflheim-pull.webp", "./niflheim-legs.webp", "./niflheim-arms.webp", "./niflheim-full.webp", "./niflheim-conditioning.webp", "./niflheim-rest.webp", "./niflheim-recovery.webp", "./reward-raven.webp", "./reward-sail.webp", "./reward-anvil.webp"];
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

self.addEventListener("message",event=>{
 if(event.data!=="check64"||!event.ports[0])return;
 event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 const keys=new Set((await cache.keys()).map(req=>req.url));
 event.ports[0].postMessage({name:cacheName,count:urls.length,ok:urls.every(url=>keys.has(url))});
 })())
});
