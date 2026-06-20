/**
 * ╔════════════════════════════════════════════════════════════════════════════╗
 * ║ PIED DE PAGE (FOOTER)                                                      ║
 * ║ Affiche les infos de contact et les réseaux sociaux                        ║
 * ╚════════════════════════════════════════════════════════════════════════════╝
 */


import styles from './Footer.module.css';

/**
 * Footer - Pied de page
 * Affiche:
 * - Informations sur la marque
 * - Contact (téléphone, adresse, horaires)
 * - Réseaux sociaux
 * - Copyright
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Colonne 1 - Marque */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Le Labo Sucré</h3>
          <p className={styles.tagline}>
            Où chaque bouchée devient un souvenir ✨
          </p>
        </div>

        {/* Colonne 2 - Contact */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Contact</h3>
          <div className={styles.contactItem}>
            <span>📞</span>
            <a href="tel:+212612345678">+212 6 12 34 56 78</a>
          </div>
          <div className={styles.contactItem}>
            <span>📍</span>
            <p>Casablanca, Maroc</p>
          </div>
          <div className={styles.contactItem}>
            <span>🕐</span>
            <p>Ouvert 7j/7 — 10h à 23h</p>
          </div>
        </div>

        {/* Colonne 3 - Réseaux */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Nous Suivre</h3>
          <div className={styles.socialLinks}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              📸 Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className={styles.copyright}>
        <p>© 2025 Le Labo Sucré — Fait avec ❤️ à Casablanca</p>
      </div>
    </footer>
  );
}
