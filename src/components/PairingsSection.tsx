

import { useCart } from '../context/CartContext';
import type { Produit } from '../types';
import styles from './PairingsSection.module.css';

/**
 * PairingsSection - Affiche les pairings (combos)
 */
export function PairingsSection() {
  const { addToCart } = useCart();

  /* ════════════════════════════════════════════════════════════════════════════
     DONNÉES DES PAIRINGS
     ════════════════════════════════════════════════════════════════════════════ */

  interface Pairing {
    id: string;
    emoji1: string;
    nom1: string;
    emoji2: string;
    nom2: string;
    prixSeule: number;
    prixCombo: number;
  }

  const pairings: Pairing[] = [
    {
      id: 'pairing-1',
      emoji1: '🍫',
      nom1: 'Brownie Chocolat',
      emoji2: '☕',
      nom2: 'Latte Caramel',
      prixSeule: 70,
      prixCombo: 58,
    },
    {
      id: 'pairing-2',
      emoji1: '🍪',
      nom1: 'Cookie Lotus',
      emoji2: '🧃',
      nom2: 'Ice Chocolate',
      prixSeule: 76,
      prixCombo: 62,
    },
    {
      id: 'pairing-3',
      emoji1: '🍰',
      nom1: 'Fondant mi-cuit',
      emoji2: '🍵',
      nom2: 'Thé Menthe Marocain',
      prixSeule: 77,
      prixCombo: 65,
    },
    {
      id: 'pairing-4',
      emoji1: '🧇',
      nom1: 'Gaufre Caramel',
      emoji2: '🥤',
      nom2: 'Milkshake Vanille',
      prixSeule: 100,
      prixCombo: 82,
    },
  ];

  /* ──────────────────────────────────────────────────────────────────────────
     HANDLER PAIRING
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Ajoute les 2 articles du pairing au panier
   * (création d'articles virtuels pour le pairing)
   */
  function handleAddPairing(pairing: Pairing) {
    // Créer des produits temporaires pour le pairing
    const prod1: Produit = {
      id: `${pairing.id}-item1`,
      nom: pairing.nom1,
      description: `${pairing.emoji1} Pairing`,
      prix: pairing.prixCombo / 2, // Moitié du prix du combo
      categorie: 'pairings',
      imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
      badge: 'Promo',
      actif: true,
    };

    const prod2: Produit = {
      id: `${pairing.id}-item2`,
      nom: pairing.nom2,
      description: `${pairing.emoji2} Pairing`,
      prix: pairing.prixCombo / 2, // Moitié du prix du combo
      categorie: 'pairings',
      imageUrl: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400',
      badge: null,
      actif: true,
    };

    // Ajouter les 2 au panier
    addToCart(prod1);
    addToCart(prod2);
  }

  /* ──────────────────────────────────────────────────────────────────────────
     RENDU
     ────────────────────────────────────────────────────────────────────────── */

  return (
    <section className={styles.section}>
      {/* En-tête */}
      <div className={styles.header}>
        <h2 className={styles.title}>🤝 Nos Pairings</h2>
        <p className={styles.subtitle}>
          Les meilleures combinaisons à prix réduit
        </p>
      </div>

      {/* Grille des pairings */}
      <div className={styles.grid}>
        {pairings.map((pairing) => {
          const economie = pairing.prixSeule - pairing.prixCombo;
          const pourcentage = Math.round((economie / pairing.prixSeule) * 100);

          return (
            <div key={pairing.id} className={styles.card}>
              {/* Produits du pairing */}
              <div className={styles.pairingContent}>
                {/* Produit 1 */}
                <div className={styles.product}>
                  <div className={styles.emoji}>{pairing.emoji1}</div>
                  <p className={styles.productName}>{pairing.nom1}</p>
                </div>

                {/* Plus */}
                <div className={styles.plus}>+</div>

                {/* Produit 2 */}
                <div className={styles.product}>
                  <div className={styles.emoji}>{pairing.emoji2}</div>
                  <p className={styles.productName}>{pairing.nom2}</p>
                </div>
              </div>

              {/* Séparateur */}
              <div className={styles.divider}></div>

              {/* Prix */}
              <div className={styles.prices}>
                <div className={styles.originalPrice}>
                  <span className={styles.label}>Prix séparé</span>
                  <span className={styles.price}>
                    {pairing.prixSeule.toFixed(2)} MAD
                  </span>
                </div>

                <div className={styles.comboPrice}>
                  <span className={styles.label}>Prix combo</span>
                  <span className={styles.price}>
                    {pairing.prixCombo.toFixed(2)} MAD
                  </span>
                </div>
              </div>

              {/* Économie */}
              <div className={styles.savings}>
                <span className={styles.badge}>
                  -{pourcentage}% ! Économie: {economie.toFixed(2)} MAD
                </span>
              </div>

              {/* Bouton */}
              <button
                className={`${styles.button} btn-primary`}
                onClick={() => handleAddPairing(pairing)}
              >
                🤝 Ajouter le Pairing
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
