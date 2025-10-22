import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDP_hqMlQkwenUCXeTTOHGASqyiBPcHTgk",
  authDomain: "burpeeeveryday.firebaseapp.com",
  projectId: "burpeeeveryday",
  storageBucket: "burpeeeveryday.firebasestorage.app",
  messagingSenderId: "810182453509",
  appId: "1:810182453509:web:ade04a69f9e3678ce6ef6c",
  measurementId: "G-WJS1ZDY6B9"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
export const db = getFirestore(app)
