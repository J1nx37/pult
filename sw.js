// «Пульт»: пуш от WebSec (Web Push) → уведомление; нажатие → открыть Пульт.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = { title: 'Пульт', body: '' };
  try { d = e.data ? e.data.json() : d; } catch (x) { d.body = e.data ? e.data.text() : ''; }
  e.waitUntil(self.registration.showNotification(d.title || 'Пульт', { body: d.body || '', icon: 'icon-180.png', badge: 'icon-180.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
