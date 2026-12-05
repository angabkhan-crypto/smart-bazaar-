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

messaging.onBackgroundMessage(function(payload) {
  console.log('[firebase-messaging-sw.js] Background message ', payload);
  const notificationTitle = (payload.notification && payload.notification.title) || 'Smart Bazar';
  const notificationOptions = {
    body: (payload.notification && payload.notification.body) || 'নতুন আপডেট এসেছে',
    icon: '/smart-bazaar-/icon.png'
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
