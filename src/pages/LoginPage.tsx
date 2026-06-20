
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './LoginPage.module.css';


export function LoginPage() {
  // State du formulaire
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Hooks
  const navigate = useNavigate();
  const { login } = useAuth();



  /**
   * Valide le formulaire avant envoi
   */
  function validerFormulaire(): boolean {
    if (!email.trim()) {
      alert('Veuillez entrer votre email');
      return false;
    }
    if (!password) {
      alert('Veuillez entrer votre mot de passe');
      return false;
    }
    return true;
  }

  /**
   * Gère la soumission du formulaire
   */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validerFormulaire()) return;

    try {
      setIsLoading(true);
      await login(email, password);

      // Vérifier le rôle et rediriger
      // Note: appUser se met à jour automatiquement après login
      // On va attendre un peu pour que le state se mette à jour
      setTimeout(() => {
        // Le hook useAuth se mettra à jour automatiquement
        // donc on peut relire appUser
        navigate('/menu');
      }, 500);
    } catch (error) {
      // Le toast d'erreur est déjà affiché par le contexte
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
            Où chaque bouchée devient un souvenir ✨
          </p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className={styles.form}>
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
                placeholder="Votre mot de passe..."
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

          {/* Bouton de connexion */}
          <button
            type="submit"
            className={`${styles.submitButton} btn-primary`}
            disabled={isLoading}
          >
            {isLoading ? '⏳ Connexion...' : '🔓 Se connecter'}
          </button>
        </form>

        {/* Lien vers inscription */}
        <div className={styles.footer}>
          <p>
            Pas encore de compte ?{' '}
            <Link to="/register" className={styles.link}>
              S'inscrire ici
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
