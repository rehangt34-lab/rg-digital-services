
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDKOgC9FwbVAliZryz0DIfXtGAFazw6I5Y",
    authDomain: "rg-digitalservices.firebaseapp.com",
    projectId: "rg-digitalservices",
    storageBucket: "rg-digitalservices.firebasestorage.app",
    messagingSenderId: "688837427223",
    appId: "1:688837427223:web:82a6646a87b1a07b095c52"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
