self.addEventListener('push', e => {
  const d = e.data?.json().data || {};
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    if (list.some(c => c.visibilityState === 'visible')) return;
    return self.registration.showNotification(d.title || 'رسالة جديدة', {body: d.body || '', tag: 'chat', renotify: true});
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(self.registration.scope));
});
