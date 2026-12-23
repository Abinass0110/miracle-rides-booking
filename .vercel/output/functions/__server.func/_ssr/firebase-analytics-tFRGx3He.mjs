import { t as getFirebaseApp } from "./firebase-app-C-YNhCxi.mjs";
import { n as isSupported, t as getAnalytics } from "../_libs/@firebase/analytics~firebase-analytics-tFRGx3He+[...].mjs";
import "../_libs/firebase3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/firebase-analytics-tFRGx3He.js
async function initializeAnalytics() {
	if (typeof window !== "undefined" && await isSupported()) getAnalytics(getFirebaseApp());
}
//#endregion
export { initializeAnalytics };
