
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import {getAuth,GoogleAuthProvider} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAZUFhkHQ_EaNTN6TBF0ZhtZBo0p6SuxOk",
    authDomain: "es6-b2-project-22aac.firebaseapp.com",
    projectId: "es6-b2-project-22aac",
    storageBucket: "es6-b2-project-22aac.firebasestorage.app",
    messagingSenderId: "419053887499",
    appId: "1:419053887499:web:a5d76590794a44ef50270e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

//24AU