import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDJ8Nrs54EW9D-XWhiTi2WxXvu8Im3EBYc",
  authDomain: "prohands-ai-platform.firebaseapp.com",
  databaseURL: "https://prohands-ai-platform-9374b-default-rtdb.firebaseio.com",
  projectId: "prohands-ai-platform",
  storageBucket: "prohands-ai-platform.firebasestorage.app",
  messagingSenderId: "452492387717",
  appId: "1:452492387717:web:88716aef6739de482850ec"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);