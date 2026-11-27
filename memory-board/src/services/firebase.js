import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore'

const env = import.meta.env

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
}

const REQUIRED_ENV = {
  apiKey: 'VITE_FIREBASE_API_KEY',
  authDomain: 'VITE_FIREBASE_AUTH_DOMAIN',
  projectId: 'VITE_FIREBASE_PROJECT_ID',
  appId: 'VITE_FIREBASE_APP_ID',
}

/** Names of required env variables that are missing; empty when config is complete. */
export const missingFirebaseEnv = Object.entries(REQUIRED_ENV)
  .filter(([key]) => !firebaseConfig[key])
  .map(([, envName]) => envName)

export const isFirebaseConfigured = missingFirebaseEnv.length === 0

export class FirebaseConfigError extends Error {
  constructor(missing) {
    super(`Firebase не налаштовано. Відсутні змінні середовища: ${missing.join(', ')}`)
    this.name = 'FirebaseConfigError'
    this.missing = missing
  }
}

let services = null

/**
 * Lazily initialises Firebase and returns the shared app, auth and Firestore instances.
 * Throws FirebaseConfigError when `.env.local` is incomplete, so callers can show
 * a readable message instead of an opaque SDK error.
 */
export function getFirebase() {
  if (!isFirebaseConfigured) throw new FirebaseConfigError(missingFirebaseEnv)

  if (!services) {
    const app = initializeApp(firebaseConfig)
    services = {
      app,
      auth: getAuth(app),
      // IndexedDB cache: instant reads on reload and offline support across tabs.
      db: initializeFirestore(app, {
        localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
      }),
    }
  }
  return services
}
