import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { requestFcmToken, onForegroundMessage } from "./services/notifications";
import apiClient from "./services/api";

// 전역 알림 추가 함수 (NotificationContext에서 사용)
declare global {
  interface Window {
    addFcmNotification?: (
      title: string,
      body: string,
      type?: "ticketing" | "schedule" | "general"
    ) => void;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// 앱 로드 시, 로그인 상태라면 토큰 등록 시도
(async () => {
  const hasAccessToken = !!localStorage.getItem("accessToken");
  if (!hasAccessToken) return;
  try {
    const token = await requestFcmToken();
    if (token) {
      await apiClient.registerDeviceToken(token);
    }
  } catch (e) {
    console.warn("앱 시작 시 디바이스 토큰 등록 실패(무시 가능):", e);
  }
})();

// 포그라운드 메시지 처리
onForegroundMessage((payload) => {
  // FCM 메시지에서 title과 body 추출
  const title = payload.notification?.title || "새로운 알림";
  const body = payload.notification?.body || "알림 내용이 없습니다.";

  // 알림 타입 추출 (데이터에서 추출하거나 기본값 사용)
  let type: "ticketing" | "schedule" | "general" = "general";
  if (payload.data?.type) {
    type = payload.data.type as "ticketing" | "schedule" | "general";
  } else if (title.includes("일정") || title.includes("스케줄")) {
    type = "schedule";
  } else if (title.includes("티켓") || title.includes("예매")) {
    type = "ticketing";
  }

  // 전역 함수가 설정되면 알림 추가
  if (window.addFcmNotification) {
    window.addFcmNotification(title, body, type);
  } else {
    // 전역 함수가 아직 설정되지 않은 경우, 로컬 스토리지에 임시 저장
    const tempNotifications = JSON.parse(
      localStorage.getItem("tempFcmNotifications") || "[]"
    );
    tempNotifications.push({
      title,
      body,
      type,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem(
      "tempFcmNotifications",
      JSON.stringify(tempNotifications)
    );
  }
});
