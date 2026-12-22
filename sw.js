// Guarda o app no aparelho: abre sem internet e se atualiza quando há conexão.
var CACHE='london-ready-v1.3';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','./manifest.webmanifest','./icon-180.png','./icon-512.png'].map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('london-ready-')===0&&n!==CACHE}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  var home=new URL('./',self.registration.scope).href,p=r.url.split(/[?#]/)[0];
  if(p===home+'index.html')p=home;
  e.respondWith(caches.open(CACHE).then(function(c){return c.match(p).then(function(hit){
    var net=fetch(p,{cache:'no-cache'}).then(function(res){return res.ok&&hit?c.put(p,res.clone()).then(function(){return res}):res});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}
    return net})}))});
