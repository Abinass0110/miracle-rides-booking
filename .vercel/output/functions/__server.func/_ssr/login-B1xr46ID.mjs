import { o as __toESM } from "../_runtime.mjs";
import { t as getFirebaseApp } from "./firebase-app-C-YNhCxi.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { n as Input, r as Label, t as Button } from "./label-DttnHG--.mjs";
import { n as useNavigate, t as Link } from "../_libs/@tanstack/react-router~router-BmVHkVZS~login-B1xr46ID+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-B1xr46ID.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
async function getAuthSdk() {
	const sdk = await import("../_libs/firebase4.mjs").then((n) => n.t);
	return {
		auth: sdk.getAuth(getFirebaseApp()),
		sdk
	};
}
async function listenToAuth(callback) {
	const { auth, sdk } = await getAuthSdk();
	return sdk.onAuthStateChanged(auth, callback);
}
async function signInWithEmail(email, password) {
	const { auth, sdk } = await getAuthSdk();
	return sdk.signInWithEmailAndPassword(auth, email, password);
}
async function createEmailAccount(email, password) {
	const { auth, sdk } = await getAuthSdk();
	return sdk.createUserWithEmailAndPassword(auth, email, password);
}
async function signInWithGoogle() {
	const { auth, sdk } = await getAuthSdk();
	return sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider());
}
function getAuthErrorMessage(error) {
	switch (error && typeof error === "object" && "code" in error ? String(error.code) : "") {
		case "auth/invalid-email": return "Enter a valid email address.";
		case "auth/invalid-credential":
		case "auth/user-not-found":
		case "auth/wrong-password": return "Email or password is incorrect.";
		case "auth/email-already-in-use": return "An account already uses this email. Sign in instead.";
		case "auth/weak-password": return "Choose a password with at least 6 characters.";
		case "auth/popup-closed-by-user": return "Google sign-in was closed before it finished.";
		case "auth/popup-blocked": return "Your browser blocked the Google sign-in window. Allow pop-ups and try again.";
		case "auth/operation-not-allowed": return "This sign-in method is not enabled for the Firebase project yet.";
		default: return "We couldn't sign you in. Check your connection and try again.";
	}
}
function LoginPage() {
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("sign-in");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [isBusy, setIsBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		let unsubscribe;
		listenToAuth((user) => {
			if (user) navigate({ to: "/" });
		}).then((stopListening) => {
			if (active) unsubscribe = stopListening;
			else stopListening();
		}).catch(() => void 0);
		return () => {
			active = false;
			unsubscribe?.();
		};
	}, [navigate]);
	const finishSignIn = async (action) => {
		setIsBusy(true);
		setError(null);
		try {
			await action();
			await navigate({ to: "/" });
		} catch (authError) {
			setError(getAuthErrorMessage(authError));
		} finally {
			setIsBusy(false);
		}
	};
	const onSubmit = (event) => {
		event.preventDefault();
		finishSignIn(mode === "sign-in" ? () => signInWithEmail(email.trim(), password) : () => createEmailAccount(email.trim(), password));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "flex h-16 items-center border-b border-border bg-background px-4 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "font-display text-lg font-extrabold tracking-wide text-primary-deep",
				children: "MIRACLE RIDES"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-1 items-center justify-center px-4 py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-elegant sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-primary",
						children: "Your account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-3xl font-extrabold text-primary-deep",
						children: mode === "sign-in" ? "Welcome back" : "Create your account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: mode === "sign-in" ? "Sign in to continue." : "Use your email to get started."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						className: "mt-7 h-11 w-full rounded-xl bg-background font-semibold",
						disabled: isBusy,
						onClick: () => void finishSignIn(signInWithGoogle),
						children: "Continue with Google"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "my-6 flex items-center gap-3 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
							"OR CONTINUE WITH EMAIL",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-4",
						onSubmit,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									autoComplete: "email",
									required: true,
									value: email,
									onChange: (event) => setEmail(event.target.value),
									className: "h-11 rounded-xl bg-background"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "password",
									type: "password",
									autoComplete: mode === "sign-in" ? "current-password" : "new-password",
									minLength: 6,
									required: true,
									value: password,
									onChange: (event) => setPassword(event.target.value),
									className: "h-11 rounded-xl bg-background"
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								className: "h-11 w-full rounded-xl font-bold",
								disabled: isBusy,
								children: isBusy ? "Please wait..." : mode === "sign-in" ? "Sign in" : "Create account"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-center text-sm text-muted-foreground",
						children: [
							mode === "sign-in" ? "New here?" : "Already have an account?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "font-bold text-primary underline underline-offset-4",
								onClick: () => {
									setError(null);
									setMode((current) => current === "sign-in" ? "sign-up" : "sign-in");
								},
								children: mode === "sign-in" ? "Create an account" : "Sign in"
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { LoginPage as component };
