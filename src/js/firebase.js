import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBcSrRrXSU5546ajeDLj1N_Un6cr09ElJw",
  authDomain: "rr-english-ebf01.firebaseapp.com",
  projectId: "rr-english-ebf01",
  storageBucket: "rr-english-ebf01.firebasestorage.app",
  messagingSenderId: "230215608283",
  appId: "1:230215608283:web:58b939c9be023be06b29fe",
  measurementId: "G-V5PKKDFS94"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
