// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDIjbOsnBiQGImDHoHUbB8yoRCH-QGiXak",
  authDomain: "coffee-store-bd-96911.firebaseapp.com",
  projectId: "coffee-store-bd-96911",
  storageBucket: "coffee-store-bd-96911.firebasestorage.app",
  messagingSenderId: "442902831333",
  appId: "1:442902831333:web:6340aee0177ca26d6c740c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

export default auth;