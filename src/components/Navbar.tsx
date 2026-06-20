/**
 * ╔════════════════════════════════════════════════════════════════════════════╗
 * ║ BARRE DE NAVIGATION (NAVBAR)                                               ║
 * ║ En haut de la page - logo, salutation, panier et déconnexion               ║
 * ╚════════════════════════════════════════════════════════════════════════════╝
 */

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

/**
 * Navbar - Barre de navigation fixe en haut
 * Affiche:
 * - Gauche: Logo "Le Labo Sucré"
 * - Centre: Salutation "Bonjour, {prenom} 👋"
 * - Droite: Icône panier avec badge + bouton déconnexion
 */
export function Navbar() {
  // Hooks
  const navigate = useNavigate();
  const { appUser, logout } = useAuth();
  const { toggleCart, totalItems } = useCart();

  /* ──────────────────────────────────────────────────────────────────────────
     DÉCONNEXION
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Gère la déconnexion et redirection vers /login
   */
  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
     RENDU
     ────────────────────────────────────────────────────────────────────────── */

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Gauche - Logo */}
        <div className={styles.left}>
          <div className={styles.logo}>Le Labo Sucré</div>
        </div>

        {/* Centre - Salutation */}
        <div className={styles.center}>
          {appUser && (
            <span className={styles.greeting}>
              Bonjour, {appUser.prenom} 👋
            </span>
          )}
        </div>

        {/* Droite - Panier + Déconnexion */}
        <div className={styles.right}>
          {/* Bouton Panier */}
          <button
            className={styles.cartButton}
            onClick={toggleCart}
            aria-label="Ouvrir le panier"
          >
            <span className={styles.cartIcon}>🛒</span>
            {totalItems > 0 && (
              <span className={styles.badge}>{totalItems}</span>
            )}
          </button>

          {/* Bouton Déconnexion */}
          <button
            className={styles.logoutButton}
            onClick={handleLogout}
            aria-label="Se déconnecter"
            title="Déconnexion"
          >
            🚪
          </button>
        </div>
      </div>
    </nav>
  );
}
