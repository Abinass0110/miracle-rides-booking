import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";

import type { Booking } from "./booking";
import { getFirebaseApp } from "./firebase-app";

export function saveBooking(booking: Booking) {
  return addDoc(collection(getFirestore(getFirebaseApp()), "bookings"), {
    ...booking,
    createdAt: serverTimestamp(),
  });
}