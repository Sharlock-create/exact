// 電波がなくても開けるようにする。index.html を更新したら、下の番号も増やす
const NAME='exact-11',SHELL=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('exact-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const keep=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NAME).then(x=>x.put(e.request,c)))}return r};
 if(e.request.mode==='navigate'){
  // 電波が弱いときは2.5秒で待つのをやめ、端末に保存した画面を出す
  const net=fetch(e.request).then(keep),old=()=>caches.match('./').then(h=>h||net);
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(ok,2500))]).then(r=>r||old()).catch(old));
 }
 else e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(keep)));
});
