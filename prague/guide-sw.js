// Only the two public trip resources explicitly saved from the guide.
const pack='prague-companion-explore-v12',base=self.registration.scope;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 let req=event.request,u=new URL(req.url),path=u.origin+u.pathname;
 if(req.method!=='GET'||![base,base+'index.html',base+'reminders.ics'].includes(path))return;
 let key=path.endsWith('.ics')?path:base;
 event.respondWith((async()=>{
 const cached=await caches.match(key,{cacheName:pack}).catch(()=>null);
 if(!cached)return fetch(req);
 if(!u.search||u.search==='?v=explore4')return cached;
 try{let live=await fetch(req);return live.ok?live:cached}catch{return cached}
 })())
});
