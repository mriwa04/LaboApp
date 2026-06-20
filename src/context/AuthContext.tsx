import React, { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import type { AppUser } from '../types';
import toast from 'react-hot-toast';


/** Interface du contexte d'authentification */
interface AuthContextType {
  // État
  currentUser: FirebaseUser | null;  // Utilisateur Firebase brut (juste email/uid)
  appUser: AppUser | null;           // Utilisateur enrichi avec prénom/rôle
  loading: boolean;                  // true pendant la vérification initiale

  // Fonctions
  register: (email: string, password: string, prenom: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

/*CRÉATION DU CONTEXTE */

export const AuthContext = createContext<AuthContextType | undefined>(undefined);


/**
 * Dictionnaire des erreurs Firebase en français
 * Traduit les codes d'erreur Firebase en messages lisibles
 */
const ERREURS_FIREBASE: Record<string, string> = {
  'auth/user-not-found': 'Aucun compte avec cet email',
  'auth/wrong-password': 'Mot de passe incorrect',
  'auth/email-already-in-use': 'Cet email est déjà utilisé',
  'auth/invalid-email': "Format d'email invalide",
  'auth/weak-password': 'Mot de passe trop court (6 caractères minimum)',
  'auth/too-many-requests': 'Trop de tentatives, réessayez plus tard',
  'auth/operation-not-allowed': 'Les mails/mots de passe sont désactivés',
  'auth/invalid-credential': 'Email ou mot de passe incorrect',
};

/**
 * Traduit un code d'erreur Firebase en français
 * @param code - Code d'erreur Firebase (ex: 'auth/user-not-found')
 * @returns Message d'erreur en français
 */
function traduireErreur(code: string): string {
  return ERREURS_FIREBASE[code] || 'Une erreur est survenue, réessayez plus tard';
}

/* PROVIDER (FOURNISSEUR DE CONTEXTE)
   */

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * AuthProvider - Wrapp l'app et fournit l'authentification à tous les composants
 * Gère:
 * - L'initialisation de l'état utilisateur au démarrage
 * - L'inscription des nouveaux utilisateurs
 * - La connexion des utilisateurs existants
 * - La déconnexion
 */
export function AuthProvider({ children }: AuthProviderProps) {
  // États
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  /* Vérifier si l'utilisateur est déjà connecté*/

  useEffect(() => {
    /**
     * onAuthStateChanged - Écoute les changements d'authentification Firebase
     * Se déclenche au démarrage et chaque fois qu'on se connecte/déconnecte
     */
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // ✅ Utilisateur connecté
          setCurrentUser(firebaseUser);

          // Récupérer les infos supplémentaires (prénom, rôle) depuis Firestore
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDocSnap = await getDoc(userDocRef);

          if (userDocSnap.exists()) {
            // Le document existe → on enrichit avec les infos Firestore
            const userData = userDocSnap.data();
            setAppUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              prenom: userData.prenom || 'Utilisateur',
              role: userData.role || 'user',
            });
          } else {
            // Document manquant → créer un user par défaut (ne devrait pas arriver)
            setAppUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              prenom: 'Utilisateur',
              role: 'user',
            });
          }
        } else {
          // ❌ Aucun utilisateur connecté
          setCurrentUser(null);
          setAppUser(null);
        }
      } catch (error) {
        console.error('Erreur lors du chargement de l\'utilisateur:', error);
      } finally {
        setLoading(false);
      }
    });

    // Nettoyer l'écoute quand le composant est démonté
    return () => unsubscribe();
  }, []);

  /* ──────────────────────────────────────────────────────────────────────────
     INSCRIPTION
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Crée un nouveau compte utilisateur
   * 1. Crée le compte Firebase Auth
   * 2. Crée un document 'users' dans Firestore avec les infos
   */
  async function register(
    email: string,
    password: string,
    prenom: string
  ): Promise<void> {
    try {
      // 1. Créer le compte dans Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      // 2. Créer le document utilisateur dans Firestore
      const userDocRef = doc(db, 'users', uid);
      await setDoc(userDocRef, {
        email,
        prenom,
        role: 'user',
        createdAt: new Date(),
      });

      setCurrentUser(userCredential.user);
      setAppUser({
        uid,
        email,
        prenom,
        role: 'user',
      });

      toast.success('✅ Compte créé avec succès !');
    } catch (error: any) {
      const message = traduireErreur(error.code);
      toast.error(message);
      throw error;
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
     CONNEXION
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Connecte un utilisateur existant avec email et mot de passe
   */
  async function login(email: string, password: string): Promise<void> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setCurrentUser(userCredential.user);
      toast.success('✅ Connexion réussie !');
    } catch (error: any) {
      const message = traduireErreur(error.code);
      toast.error(message);
      throw error;
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
     DÉCONNEXION
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Déconnecte l'utilisateur actuel
   */
  async function logout(): Promise<void> {
    try {
      await signOut(auth);
      setCurrentUser(null);
      setAppUser(null);
      toast.success('👋 Déconnexion réussie !');
    } catch (error: any) {
      toast.error('Erreur lors de la déconnexion');
      throw error;
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
     FOURNIR LE CONTEXTE
     ────────────────────────────────────────────────────────────────────────── */

  const value: AuthContextType = {
    currentUser,
    appUser,
    loading,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/* ════════════════════════════════════════════════════════════════════════════
   HOOK POUR ACCÉDER AU CONTEXTE
   ════════════════════════════════════════════════════════════════════════════ */

/**
 * Hook personnalisé pour accéder au contexte d'authentification
 * Usage: const { currentUser, login, logout } = useAuth();
 */
export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'AuthProvider');
  }
  return context;
}
