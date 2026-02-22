// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD9_d69zmZUmmnrNT0UFLRoBLVh4Ge0tZI",
  authDomain: "lab07-ionic.firebaseapp.com",
  projectId: "lab07-ionic",
  storageBucket: "lab07-ionic.firebasestorage.app",
  messagingSenderId: "489723419105",
  appId: "1:489723419105:web:48e5dbe9cab06b84f89aa0",
  measurementId: "G-QHCGP8RDJ6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);