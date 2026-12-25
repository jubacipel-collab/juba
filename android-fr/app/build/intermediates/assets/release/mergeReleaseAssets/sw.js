const C='jelis-v8';const F=['./','index.html','style.css','app.js','packs.js','subjects.js','books.js','extra.js','lab.js','fr-data.js','fr-lab.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','fonts/naskh-ar.woff2','fonts/baloo-lat.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
