self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(function(){return new Response('<meta charset="utf-8"><p>Нет интернета. Подключись и открой Roomi снова.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}))});
