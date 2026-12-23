import { c as initializeApp, o as getApp, s as getApps } from "../_libs/@firebase/analytics~firebase-BL5RgE5I~firebase-analytics-tFRGx3He~login-B1xr46ID~index+[...].mjs";
import "../_libs/firebase.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/firebase-app-C-YNhCxi.js
var firebaseConfig = {
	apiKey: "AIzaSyDHJm4xUOBg2_GO4kRXQcPHvVGl4E1NN1A",
	authDomain: "travels-4dba3.firebaseapp.com",
	projectId: "travels-4dba3",
	storageBucket: "travels-4dba3.firebasestorage.app",
	messagingSenderId: "943367110185",
	appId: "1:943367110185:web:9114ebcd79dce370152638",
	measurementId: "G-XL7GR864WT"
};
function getFirebaseApp() {
	return getApps().length ? getApp() : initializeApp(firebaseConfig);
}
//#endregion
export { getFirebaseApp as t };
