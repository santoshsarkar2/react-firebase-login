// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_l84hoO6y4GwDptPB5ijdi43hahwE2BM",
  authDomain: "react-app-8a0dd.firebaseapp.com",
  databaseURL: "https://react-app-8a0dd-default-rtdb.firebaseio.com",
  projectId: "react-app-8a0dd",
  storageBucket: "react-app-8a0dd.firebasestorage.app",
  messagingSenderId: "320815782224",
  appId: "1:320815782224:web:3285e4ec48027965a3f455",
  measurementId: "G-M9KKEVSXHH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth();
export const db=getFirestore(app);
export default app;
export const provider = new GoogleAuthProvider();