// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyACCHNqeB8FGDAM55nvidO-I3latDYadoM",
  authDomain: "uni-checker.firebaseapp.com",
  projectId: "uni-checker",
  storageBucket: "uni-checker.firebasestorage.app",
  messagingSenderId: "360996244520",
  appId: "1:360996244520:web:278a3bd0769ddccedf391d",
  measurementId: "G-158KL8G3JM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
