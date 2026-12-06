importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAqWQmO1zu3Te5rKAzBfEhKaq9odDsAKhA",
  authDomain: "smart-bazaar-4eb42.firebaseapp.com",
  projectId: "smart-bazaar-4eb42",
  storageBucket: "smart-bazaar-4eb42.firebasestorage.app",
  messagingSenderId: "267014898657",
  appId: "1:267014898657:web:8702d55368e16fb6e388a0"
});

const messaging = firebase.messaging();

// ব্যাকগ্রাউন্ডে মেসেজ আসলে নোটিফিকেশন দেখাবে
messaging.onBackgroundMessage(function(payload) {
  console.log('[firebase-messaging-sw.js] Background message ', payload);

  const notification = payload.notification || {};
  const data = payload.data || {};

  const notificationTitle = notification.title || data.title || 'Smart Bazar';
  const notificationOptions = {
    body: notification.body || data.body || 'নতুন আপডেট এসেছে',
    icon: '/smart-bazaar-/smart-bazar-logo.jpg',
    badge: '/smart-bazaar-/smart-bazar-logo.jpg',
    tag: 'smart-bazar-noti',
    renotify: true,
    data: {
      url: data.url || data.link || data.click_action || '/smart-bazaar-/'
    }
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

// নোটিফিকেশনে ক্লিক করলে সাইট খুলবে
self.addEventListener('notificationclick', function(event) {
  console.log('[firebase-messaging-sw.js] Notification click ', event);
  event.notification.close();

  const url = (event.notification.data && event.notification.data.url) || '/smart-bazaar-/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      // যদি সাইট আগেই খোলা থাকে, তাহলে ওইটাতেই ফোকাস করো
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if ('focus' in client) {
          return client.focus();
        }
      }
      // খোলা না থাকলে নতুন করে খোলো
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    })
  );
});
