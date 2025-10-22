import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyBGzcCMOwNhY51ECFjD_r8hctasGEdG_2M",
  authDomain: "daily-burpee.firebaseapp.com",
  projectId: "daily-burpee",
  storageBucket: "daily-burpee.firebasestorage.app",
  messagingSenderId: "213535832767",
  appId: "1:213535832767:web:8e2c490a2774faa3be240a",
  measurementId: "G-J2MFHJ3176"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
export const db = getFirestore(app)
