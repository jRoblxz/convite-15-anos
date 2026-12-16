import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
// Vite embeds VITE_* at build time: missing on the host (e.g. Vercel) means the RSVP can never save.
if (!firebaseConfig.projectId) console.error("Firebase sem configuração: defina as variáveis VITE_FIREBASE_* no Vercel e faça redeploy.");

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
