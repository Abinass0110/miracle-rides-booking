import type { Unsubscribe, User } from "firebase/auth";

import { getFirebaseApp } from "./firebase-app";

async function getAuthSdk() {
  const sdk = await import("firebase/auth");
  return { auth: sdk.getAuth(getFirebaseApp()), sdk };
}

export async function listenToAuth(callback: (user: User | null) => void): Promise<Unsubscribe> {
  const { auth, sdk } = await getAuthSdk();
  return sdk.onAuthStateChanged(auth, callback);
}

export async function signInWithEmail(email: string, password: string) {
  const { auth, sdk } = await getAuthSdk();
  return sdk.signInWithEmailAndPassword(auth, email, password);
}

export async function createEmailAccount(email: string, password: string) {
  const { auth, sdk } = await getAuthSdk();
  return sdk.createUserWithEmailAndPassword(auth, email, password);
}

export async function signInWithGoogle() {
  const { auth, sdk } = await getAuthSdk();
  return sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider());
}