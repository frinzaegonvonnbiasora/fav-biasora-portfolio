// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDacKBjUfRKfQDf0arpLJKlA6_a3o5pU70",
  authDomain: "portfolio-engr.firebaseapp.com",
  projectId: "portfolio-engr",
  storageBucket: "portfolio-engr.firebasestorage.app",
  messagingSenderId: "936862608589",
  appId: "1:936862608589:web:89b39462850a57d2960d84",
  measurementId: "G-S7HPDLLQ1C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);