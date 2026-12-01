import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from './firebase.js'

export async function register(name, email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(user, { displayName: name })
}

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function loginWithGoogle() {
  return signInWithPopup(auth, new GoogleAuthProvider())
}

export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email)
}

export function logout() {
  return signOut(auth)
}

const ERROR_MESSAGES = {
  'auth/invalid-credential': 'Неправильна пошта або пароль.',
  'auth/invalid-email': 'Некоректна адреса пошти.',
  'auth/email-already-in-use': 'Ця пошта вже зареєстрована.',
  'auth/weak-password': 'Пароль має містити щонайменше 6 символів.',
  'auth/popup-closed-by-user': 'Вікно входу через Google закрито.',
  'auth/too-many-requests': 'Забагато спроб. Спробуйте пізніше.',
  'auth/network-request-failed': 'Немає з’єднання з мережею.',
}

export function authErrorMessage(error) {
  return ERROR_MESSAGES[error.code] ?? 'Не вдалося виконати дію. Спробуйте ще раз.'
}
