// 電波がないときも使えるように、ファイルを端末に保存する。つながるときは新しいファイルを優先する
const V='kaigo-ca11f0f1b7',FILES=["./", "q38.js", "p38.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kaigo-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const late=ms=>new Promise((_,n)=>setTimeout(()=>n(Error('late')),ms));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(u.origin===location.origin){e.respondWith((async()=>{const c=await caches.open(V);try{const a=await Promise.race([fetch(r),late(4000)]);if(a.ok)e.waitUntil(c.put(r,a.clone()));if(a.ok||a.status<500)return a;throw Error()}catch(x){return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('./'):null)||Response.error()}})())}});
