import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, isSupported } from 'firebase/messaging';
import type { Messaging } from 'firebase/messaging';
import firebaseConfig from '../config/firebaseConfig';

// firebaseConfig.ts에서 env 또는 window.firebaseConfig를 병합하여 가져옴

let messagingInstance: Messaging | null = null;

export async function ensureMessaging(): Promise<Messaging | null> {
  try {
    const supported = await isSupported();
    if (!supported) return null;
    if (!messagingInstance) {
      const app = initializeApp(firebaseConfig);
      messagingInstance = getMessaging(app);
    }
    return messagingInstance;
  } catch (e) {
    console.error('FCM 초기화 실패:', e);
    return null;
  }
}

export async function requestFcmToken(vapidKey?: string): Promise<string | null> {
  const messaging = await ensureMessaging();
  if (!messaging) return null;
  try {
    // 알림 권한 요청
    if (Notification && Notification.permission !== 'granted') {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        console.warn('알림 권한이 거부되었습니다.');
        return null;
      }
    }
    // 서비스워커 등록이 먼저 필요 (Vite 기준 /firebase-messaging-sw.js 는 public 루트)
    if ('serviceWorker' in navigator) {
      // 등록 시도
      await navigator.serviceWorker.register('/firebase-messaging-sw.js');

      // 활성화 대기: 일부 브라우저에서 등록 직후 active 되지 않아 PushManager.subscribe가 실패할 수 있음
      const readyReg = await navigator.serviceWorker.ready;

      // getToken 호출 (활성화된 registration 사용)
      const tryGetToken = async (): Promise<string | null> => {
        const key = vapidKey || import.meta.env.VITE_FIREBASE_VAPID_KEY
        if (!key) {
          console.warn('FCM 토큰 발급 실패: VAPID Public Key가 설정되지 않았습니다. VITE_FIREBASE_VAPID_KEY를 확인하세요.')
          return null
        }
        const token = await getToken(messaging, {
          vapidKey: key,
          serviceWorkerRegistration: readyReg,
        });
        return token || null;
      };

      try {
        return await tryGetToken();
      } catch (err: any) {
        // 활성화 경합으로 실패했을 가능성: 짧게 한 번 더 대기 후 재시도
        if (String(err?.message || err).includes('no active Service Worker')) {
          await new Promise((r) => setTimeout(r, 500));
          return await tryGetToken();
        }
        throw err;
      }
    }
    return null;
  } catch (e: any) {
    if (e?.code === 'messaging/permission-blocked') {
      console.warn('알림 권한이 차단되었습니다. 브라우저 설정에서 알림 권한을 허용하세요.');
      return null;
    }
    console.error('FCM 토큰 발급 실패:', e);
    return null;
  }
}

export async function onForegroundMessage(callback: (payload: any) => void) {
  const messaging = await ensureMessaging();
  if (!messaging) return;
  onMessage(messaging, (payload) => callback(payload));
}


