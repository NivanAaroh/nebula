const C='neb-v3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','style.css','app.js','sync.js','google.js','config.js','favicon/site.webmanifest']))));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||new URL(r.url).pathname.startsWith('/api/'))return;
 e.respondWith(fetch(r).then(res=>{const copy=res.clone();if(res.ok)caches.open(C).then(c=>c.put(r,copy));return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});