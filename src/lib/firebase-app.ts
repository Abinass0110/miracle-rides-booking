import { getApp, getApps, initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDHJm4xUOBg2_GO4kRXQcPHvVGl4E1NN1A",
  authDomain: "travels-4dba3.firebaseapp.com",
  projectId: "travels-4dba3",
  storageBucket: "travels-4dba3.firebasestorage.app",
  messagingSenderId: "943367110185",
  appId: "1:943367110185:web:9114ebcd79dce370152638",
  measurementId: "G-XL7GR864WT",
};

export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}