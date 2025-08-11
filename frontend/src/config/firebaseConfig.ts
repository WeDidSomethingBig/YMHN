// 브라우저 전역(window.firebaseConfig) 또는 Vite 환경변수에서 Firebase 설정을 가져온다
// 우선순위: Vite env > window.firebaseConfig

type FirebaseClientConfig = {
  apiKey: string
  authDomain: string
  projectId: string
  storageBucket: string
  messagingSenderId: string
  appId: string
}

function pickDefined<T extends Record<string, any>>(obj: T): Partial<T> {
  const out: Partial<T> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null && v !== '') {
      ;(out as any)[k] = v
    }
  }
  return out
}

const envConfig = pickDefined<FirebaseClientConfig>({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const globalConfig = (typeof window !== 'undefined' && (window as any).firebaseConfig) || {}

const merged: FirebaseClientConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
  ...(globalConfig as FirebaseClientConfig),
  ...(envConfig as FirebaseClientConfig),
}

export default merged


