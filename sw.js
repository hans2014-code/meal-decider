// Keeps the app and its data on the phone so it opens offline. Bump VERSION whenever any file changes.
const VERSION='meal-decider-30',FILES=['./','index.html','lang-zh.js','manifest.webmanifest','data/places.json','fonts/gabarito.woff2','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// The page itself: always try the internet first, so a new version shows the next time the app opens.
// The saved copy is used when the phone is offline, or when the internet takes longer than 3.5 seconds.
async function page(c){const hit=await c.match('./'),
  net=fetch('./',{cache:'no-store'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});
  if(!hit)return net;
  return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),3500))])}
// Everything else of the app's own (data, icons): use the saved copy and refresh it in the background. Other sites go straight to the network.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const isPage=e.request.mode==='navigate'||u.pathname.endsWith('/index.html');
  e.respondWith(caches.open(VERSION).then(async c=>{if(isPage)return page(c);const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net}))});
