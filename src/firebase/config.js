import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ⚠️  Replace with your real Firebase project config
// Go to: Firebase Console → Project Settings → Your Apps → Web App
const firebaseConfig = {
  apiKey: "AIzaSyAFXQLnUzicUCsZZ4YLJiyJUYCrg-KO20Q",
  authDomain: "hireflow-70c99.firebaseapp.com",
  projectId: "hireflow-70c99",
  storageBucket: "hireflow-70c99.firebasestorage.app",
  messagingSenderId: "995349880549",
  appId: "1:995349880549:web:d178e75801a62d81313e0c",
  measurementId: "G-GQ3P5B183W"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
