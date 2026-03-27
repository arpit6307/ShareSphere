// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// In details ko apne Firebase Console se replace karein
const firebaseConfig = {
  apiKey: "AIzaSyCNavRDUdtNooa5OcVMm6X5UxrrhrLXj9E",
  authDomain: "share-sphere-d51e8.firebaseapp.com",
  projectId: "share-sphere-d51e8",
  storageBucket: "share-sphere-d51e8.firebasestorage.app",
  messagingSenderId: "711399887487",
  appId: "1:711399887487:web:09685fbe3fa45bd402654a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;