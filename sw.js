const CACHE='body-coach-v3';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)))});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith((async()=>{const cached=await caches.match(event.request);try{const fresh=await fetch(event.request);if(fresh.ok&&new URL(event.request.url).origin===self.location.origin){const cache=await caches.open(CACHE);cache.put(event.request,fresh.clone())}return fresh}catch(e){return cached||Response.error()}})())});
