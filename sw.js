const V='iar-v1';
const CORE=['./','index.html','stops.json','manifest.webmanifest','icon.png','icon-192.png','apple-touch-icon.png'];
const IMGS=["images/durak-01.jpg", "images/durak-02.jpg", "images/durak-03.jpg", "images/durak-04.jpg", "images/durak-05.jpg", "images/durak-06.jpg", "images/durak-07.jpg", "images/durak-08.jpg", "images/durak-09.jpg", "images/durak-10.jpg", "images/durak-11.jpg", "images/durak-12.jpg", "images/durak-13.jpg", "images/durak-14.jpg", "images/durak-15.jpg", "images/durak-16.jpg", "images/durak-17.jpg", "images/durak-18.jpg", "images/durak-19.jpg", "images/durak-20.jpg", "images/durak-21.jpg", "images/durak-22.jpg", "images/durak-23.jpg", "images/durak-24.jpg", "images/durak-25.jpg", "images/durak-26.jpg", "images/durak-27.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>c.addAll(IMGS).catch(()=>{}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname.includes('youtube'))return;
 if(r.mode==='navigate'||u.pathname.endsWith('stops.json')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 if(u.origin===location.origin||u.hostname.endsWith('gstatic.com')||u.hostname.endsWith('googleapis.com')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))}});
