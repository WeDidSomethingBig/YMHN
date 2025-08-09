import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { requestFcmToken, onForegroundMessage } from './services/notifications'
import apiClient from './services/api'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// 앱 로드 시, 로그인 상태라면 토큰 등록 시도
;(async () => {
  const hasAccessToken = !!localStorage.getItem('accessToken')
  if (!hasAccessToken) return
  try {
    const token = await requestFcmToken()
    if (token) {
      await apiClient.registerDeviceToken(token)
    }
  } catch (e) {
    console.warn('앱 시작 시 디바이스 토큰 등록 실패(무시 가능):', e)
  }
})()

// 포그라운드 메시지 로그(필요 시 UI 알림과 연결)
onForegroundMessage((payload) => {
  console.log('FCM 포그라운드 메시지:', payload)
})
