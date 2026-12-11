// টাকা পালস ২.০ — অফলাইন সার্ভিস ওয়ার্কার
// এটি শুধু অ্যাপের ফাইল ক্যাশ করে। আপনার হিসাব (localStorage ও Firebase) এর সাথে এর কোনো সম্পর্ক নেই, তাই আপডেটে ডেটা যায় না।
const V='tp2-shell-v2';
const SHELL=["./", "index.html", "manifest.webmanifest", "firebase-config.js", "fonts/fonts.css", "vendor/firebase-app-compat.js", "vendor/firebase-auth-compat.js", "vendor/firebase-firestore-compat.js", "icons/icon-192.png", "icons/icon-512.png", "fonts/anek-bangla-bengali-400-normal.woff2", "fonts/anek-bangla-latin-400-normal.woff2", "fonts/anek-bangla-bengali-500-normal.woff2", "fonts/anek-bangla-latin-500-normal.woff2", "fonts/anek-bangla-bengali-700-normal.woff2", "fonts/anek-bangla-latin-700-normal.woff2", "fonts/tiro-bangla-bengali-400-normal.woff2", "fonts/tiro-bangla-latin-400-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/__/'))return;
 e.respondWith(caches.open(V).then(async c=>{
  const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  const res=await net;return res||c.match('index.html')}))});
