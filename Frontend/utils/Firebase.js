// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth";


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_KEY,
  authDomain: "ecommerce-7eec2.firebaseapp.com",
  projectId: "ecommerce-7eec2",
  storageBucket: "ecommerce-7eec2.firebasestorage.app",
  messagingSenderId: "277253628099",
  appId: "1:277253628099:web:02676e3ed9154557658276"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {auth,provider};