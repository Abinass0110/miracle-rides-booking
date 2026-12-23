import { getApp, getApps, initializeApp } from "firebase/app";
import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";

import type { Booking } from "./booking";

const firebaseConfig = {
  apiKey: "AIzaSyAzIZ7hULUXgyx0nitDpgSJLBlXiohmkq4",
  authDomain: "abinas-66cd9.firebaseapp.com",
  projectId: "abinas-66cd9",
  storageBucket: "abinas-66cd9.firebasestorage.app",
  messagingSenderId: "90030158573",
  appId: "1:90030158573:web:30532bce4b4512aeda52e4",
  measurementId: "G-RYQ4QV3ZG8",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export function saveBooking(booking: Booking) {
  return addDoc(collection(db, "bookings"), {
    ...booking,
    createdAt: serverTimestamp(),
  });
}