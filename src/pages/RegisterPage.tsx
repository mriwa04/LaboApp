

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { doc } from 'firebase/firestore';
import { db } from '../firebase/config';
import toast from 'react-hot-toast';
import styles from './RegisterPage.module.css';


export function RegisterPage() {
  // State du formulaire
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Hooks
  const navigate = useNavigate();
  const { register } = useAuth();



  /**
   * Valide tous les champs du formulaire
   */
  function validerFormulaire(): boolean {
    // Prénom
    if (!prenom.trim()) {
      toast.error('Veuillez entrer votre prénom');
      return false;
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Format d'email invalide");
      return false;
    }

    // Mot de passe
    if (password.length < 6) {
      toast.error('Mot de passe trop court (minimum 6 caractères)');
      return false;
    }

    // Confirmation mot de passe
    if (password !== confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas');
      return false;
    }

    return true;
  }

  

  /**
   * Crée le compte utilisateur dans Firebase
   */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validerFormulaire()) return;

    try {
      setIsLoading(true);

      // 1. Créer le compte dans Firebase Auth
      await register(email, password, prenom);

      // 2. Créer le document utilisateur dans Firestore
      // onAuthStateChanged dans AuthContext va créer le document automatiquement
      // Donc on attend juste et on redirige

      setTimeout(() => {
        toast.success('✅ Bienvenue dans Le Labo Sucré !');
        navigate('/menu');
      }, 500);
    } catch (error: any) {
      // L'erreur a déjà été traitée par le contexte
      console.error('Erreur inscription:', error);
    } finally {
      setIsLoading(false);
    }
  }



  return (
    <div className={styles.container}>
      {/* Fond avec éléments décoratifs */}
      <div className={styles.background}></div>

      {/* Carré décoratif 1 */}
      <div className={styles.decorative} style={{ top: '10%', left: '5%' }}></div>

      {/* Carré décoratif 2 */}
      <div className={styles.decorative} style={{ bottom: '15%', right: '8%' }}></div>

      {/* Contenu principal */}
      <div className={styles.card}>
        {/* En-tête */}
        <div className={styles.header}>
          <h1 className={styles.logo}>Le Labo Sucré</h1>
          <p className={styles.tagline}>
            Créez votre compte et découvrez nos délices
          </p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Champ Prénom */}
          <div className={styles.formGroup}>
            <label htmlFor="prenom">Prénom</label>
            <input
              id="prenom"
              type="text"
              placeholder="Votre prénom..."
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Champ Email */}
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Votre email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Champ Mot de passe */}
          <div className={styles.formGroup}>
            <label htmlFor="password">Mot de passe</label>
            <div className={styles.passwordInput}>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Au moins 6 caractères..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className={styles.togglePassword}
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? '👁' : '👁‍🗨'}
              </button>
            </div>
          </div>

          {/* Champ Confirmation Mot de passe */}
          <div className={styles.formGroup}>
            <label htmlFor="confirmPassword">Confirmer mot de passe</label>
            <div className={styles.passwordInput}>
              <input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                placeholder="Confirmer votre mot de passe..."
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className={styles.togglePassword}
                onClick={() => setShowConfirm(!showConfirm)}
                tabIndex={-1}
              >
                {showConfirm ? '👁' : '👁‍🗨'}
              </button>
            </div>
          </div>

          {/* Bouton d'inscription */}
          <button
            type="submit"
            className={`${styles.submitButton} btn-primary`}
            disabled={isLoading}
          >
            {isLoading ? '⏳ Création...' : '✅ Créer mon compte'}
          </button>
        </form>

        {/* Lien vers connexion */}
        <div className={styles.footer}>
          <p>
            Vous avez déjà un compte ?{' '}
            <Link to="/login" className={styles.link}>
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
