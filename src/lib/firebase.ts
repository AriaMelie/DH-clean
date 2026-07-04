import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2-1hvZziPQWRJGu2WTJkMjK-Wq3B8fB0",
  authDomain: "dhclean-web.firebaseapp.com",
  projectId: "dhclean-web",
  storageBucket: "dhclean-web.firebasestorage.app",
  messagingSenderId: "993365011216",
  appId: "1:993365011216:web:0dacd90a2ae4fb42085395",
  measurementId: "G-S2Q0HYFFNX"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const ADMIN_PHONE = "01080880422";
