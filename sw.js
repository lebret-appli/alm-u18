// Perf – réception des notifications (v3.17). Aucune donnée personnelle ici.
var APP = 'https://script.google.com/macros/s/AKfycbx5jKzu5Ll_3UR6MEpzcOfkwUD2jmNsh-r6kbGQZNXuTRpxIgNxdpk9F5_TIlSpDrMV/exec';
var CODE = new URL(self.location.href).searchParams.get('j') || '';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  // le signal arrive sans texte : on demande le message à l'appli
  e.waitUntil(fetch(APP + '?notif=' + encodeURIComponent(CODE)).then(function (r) { return r.json(); }).catch(function () { return null; }).then(function (m) {
    m = m || {};
    return self.registration.showNotification(m.title || 'Perf', {
      body: m.body || 'Tu as quelque chose à remplir dans Perf 📝',
      icon: 'icone-192.png', badge: 'icone-192.png', tag: m.tag || 'perf',
      data: { url: self.registration.scope + '?j=' + encodeURIComponent(CODE) }
    });
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ('focus' in list[i]) return list[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
