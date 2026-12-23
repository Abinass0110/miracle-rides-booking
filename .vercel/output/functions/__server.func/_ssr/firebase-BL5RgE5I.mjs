import { t as getFirebaseApp } from "./firebase-app-C-YNhCxi.mjs";
import { i as serverTimestamp, n as collection, r as getFirestore, t as addDoc } from "../_libs/@firebase/firestore~firebase-BL5RgE5I+[...].mjs";
import "../_libs/firebase2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/firebase-BL5RgE5I.js
function saveBooking(booking) {
	return addDoc(collection(getFirestore(getFirebaseApp()), "bookings"), {
		...booking,
		createdAt: serverTimestamp()
	});
}
//#endregion
export { saveBooking };
