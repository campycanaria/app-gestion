const CACHE='campy-launcher-v42';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin&&e.request.mode==='navigate')e.respondWith(fetch(e.request));});
self.addEventListener('push',e=>{let p={};try{p=e.data.json();}catch{}e.waitUntil(self.registration.showNotification(p.title||'Campy Canaria',{body:p.body||'Nuevo aviso',icon:'./icon-192.png',badge:'./icon-192.png',tag:p.tag||'campy',data:{task:p.task||''}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL('./index.html',self.registration.scope);url.searchParams.set('notifications','1');if(e.notification.data?.task)url.searchParams.set('task',e.notification.data.task);e.waitUntil(clients.openWindow(url.href));});
