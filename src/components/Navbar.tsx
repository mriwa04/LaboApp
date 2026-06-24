

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';


export function Navbar() {
  // Hooks
  const navigate = useNavigate();
  const { appUser, logout } = useAuth();
  const { toggleCart, totalItems } = useCart();

 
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
              Bonjour, {appUser.prenom} 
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
