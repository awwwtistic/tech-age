import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBzIReAGO0QYOeNRrY7yW6aPrtayYU8J1w",
  authDomain: "tech-age-computer-zone.firebaseapp.com",
  projectId: "tech-age-computer-zone",
  storageBucket: "tech-age-computer-zone.firebasestorage.app",
  messagingSenderId: "258738820322",
  appId: "1:258738820322:web:aaf2b940e495e47f6ffabb",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
