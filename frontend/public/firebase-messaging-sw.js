/* global self */
importScripts('https://www.gstatic.com/firebasejs/10.12.4/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.4/firebase-messaging-compat.js');
// 퍼블릭 정적 설정 로드 (frontend/public/firebase-config.js)
importScripts('/firebase-config.js');

firebase.initializeApp(self.firebaseConfig);

const messaging = firebase.messaging();

// 백그라운드 메시지 처리
messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || '알림';
  const body = payload?.notification?.body || '';
  const icon = (payload?.notification?.image) || '/vite.svg';

  self.registration.showNotification(title, {
    body,
    icon
  });
});


