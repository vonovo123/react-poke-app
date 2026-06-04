// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDu7MsD2as3pDpR34NGsTfn3Y1IEpiJOj8",
  authDomain: "react-poke-app-84e44.firebaseapp.com",
  projectId: "react-poke-app-84e44",
  storageBucket: "react-poke-app-84e44.firebasestorage.app",
  messagingSenderId: "122207496040",
  appId: "1:122207496040:web:85fe63c4f7d66ff61918dd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;