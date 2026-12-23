import { getAnalytics, isSupported } from "firebase/analytics";

import { getFirebaseApp } from "./firebase-app";

export async function initializeAnalytics() {
  if (typeof window !== "undefined" && (await isSupported())) {
    getAnalytics(getFirebaseApp());
  }
}