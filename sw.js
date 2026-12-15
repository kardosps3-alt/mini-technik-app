// MiNi Technik Web Push. Žiadne cachovanie výkazov ani citlivých údajov.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('push', event => {
  let payload={};
  try { payload=event.data?.json()||{}; } catch {}
  event.waitUntil(self.registration.showNotification('MiNi Technik',{
    body:'Máš nový pokyn od administrátora.',
    icon:new URL('icon-192.png',self.registration.scope).href,
    tag:typeof payload.tag==='string'?payload.tag:'mini-notice',
    renotify:true,
    silent:false,
    data:{miniNotice:true}
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async()=>{
    const scope=self.registration.scope;
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const existing=windows.find(c=>c.url.startsWith(scope));
    if(existing){await existing.focus();existing.postMessage({type:'MINI_NOTICE_OPEN'});return;}
    await self.clients.openWindow(new URL('index.html',scope).href);
  })());
});
