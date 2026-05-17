import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCuPR3MeuDzTTzHF3jf6FOlcIYpa5PxLH4",
  authDomain: "goal-portal-aaaba.firebaseapp.com",
  projectId: "goal-portal-aaaba",
  storageBucket: "goal-portal-aaaba.firebasestorage.app",
  messagingSenderId: "159039565866",
  appId: "1:159039565866:web:51311c9f61c2563990d353"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app); 
