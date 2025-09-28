// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD16qGnToDqsfbLn7W-rJEoyopsqLBg8Vo",
  authDomain: "netflix-gpt-7b403.firebaseapp.com",
  projectId: "netflix-gpt-7b403",
  storageBucket: "netflix-gpt-7b403.firebasestorage.app",
  messagingSenderId: "1043143476345",
  appId: "1:1043143476345:web:4362d056bcfec3021780a8",
  measurementId: "G-BLW0LR59NJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


 export const auth = getAuth();