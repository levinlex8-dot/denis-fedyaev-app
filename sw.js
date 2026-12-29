const key='df-app-v1';
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./denis.jpg','./manifest.webmanifest','./icon180.png','./icon192.png','./icon512.png'])));
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))))}
