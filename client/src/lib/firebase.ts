import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const hasFirebaseConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app: FirebaseApp | null = null;
let firebaseAuth: Auth;

if (hasFirebaseConfig) {
  app = initializeApp(firebaseConfig);
  firebaseAuth = getAuth(app);
  isSupported().then((supported) => {
    if (supported && app) getAnalytics(app);
  });
} else {
  console.warn(
    "[Firebase] Missing VITE_FIREBASE_* env vars. Auth is disabled until .env is configured.",
  );
  // Minimal stub so the app can render without crashing
  firebaseAuth = {
    currentUser: null,
    onAuthStateChanged: (_cb: unknown) => () => {},
  } as Auth;
}

export { firebaseAuth };
