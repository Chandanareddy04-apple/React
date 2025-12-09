// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAOzQzXSvPcgjahq-stWBx9id6FOtJ5izQ",
  authDomain: "lazeeez-51d0d.firebaseapp.com",
  projectId: "lazeeez-51d0d",
  storageBucket: "lazeeez-51d0d.firebasestorage.app",
  messagingSenderId: "857858714914",
  appId: "1:857858714914:web:29201f80e01c40d120497b",
  measurementId: "G-N82NJPR1ZM"
};

const app = initializeApp(firebaseConfig);

// Export Firebase services you want to use
export const auth = getAuth(app);


