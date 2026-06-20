import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

/**
 * Configuration Firebase
 * Les valeurs proviennent des variables d'environnement (fichier .env)
 * Jamais committer le fichier .env sur GitHub !
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialiser l'application Firebase
const app = initializeApp(firebaseConfig);

// Exporter les services Firebase pour utilisation dans les contextes
/** Instance Firebase Auth pour l'authentification */
export const auth = getAuth(app);

/** Instance Firestore pour la base de données */
export const db = getFirestore(app);

