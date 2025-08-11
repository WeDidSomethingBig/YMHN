import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const {
  VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_APP_ID,
} = process.env

const missing = []
for (const [k, v] of Object.entries({
  VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_APP_ID,
})) {
  if (!v) missing.push(k)
}

const content = `// Auto-generated at build time by generate-firebase-config.mjs
self.firebaseConfig = {
  apiKey: ${JSON.stringify(VITE_FIREBASE_API_KEY || '')},
  authDomain: ${JSON.stringify(VITE_FIREBASE_AUTH_DOMAIN || '')},
  projectId: ${JSON.stringify(VITE_FIREBASE_PROJECT_ID || '')},
  storageBucket: ${JSON.stringify(VITE_FIREBASE_STORAGE_BUCKET || '')},
  messagingSenderId: ${JSON.stringify(VITE_FIREBASE_MESSAGING_SENDER_ID || '')},
  appId: ${JSON.stringify(VITE_FIREBASE_APP_ID || '')}
}
`

const out = resolve(process.cwd(), 'public', 'firebase-config.js')
await writeFile(out, content, 'utf8')

if (missing.length) {
  console.warn('[generate-firebase-config] Missing envs:', missing.join(', '))
}

console.log('[generate-firebase-config] Wrote', out)


