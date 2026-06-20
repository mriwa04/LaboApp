
import styles from './OffresSection.module.css';

/**
 * OffresSection - Affiche les offres spéciales
 * Les offres sont des promotions à temps limité
 * 
 * 6 offres prédéfinies
 */
export function OffresSection() {
  /* ════════════════════════════════════════════════════════════════════════════
     DONNÉES DES OFFRES
     ════════════════════════════════════════════════════════════════════════════ */

  interface Offre {
    id: string;
    emoji: string;
    titre: string;
    description: string;
    prix: number;
    prixOriginal?: number;
    pourcentage?: number;
    details?: string;
  }

  const offres: Offre[] = [
    {
      id: 'offre-1',
      emoji: '👫',
      titre: 'Duo Cookie + Boisson',
      description: 'Un cookie au chocolat + une boisson chaude',
      prix: 50,
      prixOriginal: 65,
      pourcentage: 23,
      details: 'Parfait pour 2 personnes',
    },
    {
      id: 'offre-2',
      emoji: '🍫',
      titre: 'Plateau 6 Brownies',
      description: 'Assortiment de 6 brownies variés',
      prix: 195,
      prixOriginal: 240,
      pourcentage: 19,
      details: 'Pour les amateurs de chocolat',
    },
    {
      id: 'offre-3',
      emoji: '🧇',
      titre: 'Combo Gaufre + Glace + Boisson',
      description: 'Gaufre chaude, glace et boisson froide',
      prix: 85,
      prixOriginal: 107,
      pourcentage: 20,
      details: 'Le trio parfait pour l\'été',
    },
    {
      id: 'offre-4',
      emoji: '🥤',
      titre: 'Brookie + Milkshake',
      description: 'Brownie-cookie géant + milkshake',
      prix: 80,
      prixOriginal: 100,
      pourcentage: 20,
      details: 'Texture irrésistible',
    },
    {
      id: 'offre-5',
      emoji: '⏰',
      titre: 'Happy Hour 15h-17h',
      description: '-20% sur TOUS les sweets',
      prix: 0,
      pourcentage: 20,
      details: 'Tous les jours sauf dimanche',
    },
    {
      id: 'offre-6',
      emoji: '🎁',
      titre: 'Sweet Box Mystère',
      description: 'Surprise du chef chaque jour',
      prix: 249,
      prixOriginal: 320,
      pourcentage: 22,
      details: 'Édition limitée quotidienne',
    },
  ];

  /* ──────────────────────────────────────────────────────────────────────────
     RENDU
     ────────────────────────────────────────────────────────────────────────── */

  return (
    <section className={styles.section}>
      {/* En-tête */}
      <div className={styles.header}>
        <h2 className={styles.title}>⭐ Offres Spéciales</h2>
        <p className={styles.subtitle}>
          Promotions à durée limitée — Ne les manquez pas !
        </p>
      </div>

      {/* Grille des offres */}
      <div className={styles.grid}>
        {offres.map((offre) => (
          <div key={offre.id} className={styles.card}>
            {/* Badge réduction */}
            {offre.pourcentage && (
              <div className={styles.badgeReduction}>
                -{offre.pourcentage}%
              </div>
            )}

            {/* Emoji/Icône */}
            <div className={styles.emoji}>{offre.emoji}</div>

            {/* Titre */}
            <h3 className={styles.titre}>{offre.titre}</h3>

            {/* Description */}
            <p className={styles.description}>{offre.description}</p>

            {/* Détails */}
            {offre.details && (
              <p className={styles.details}>{offre.details}</p>
            )}

            {/* Prix */}
            <div className={styles.priceSection}>
              {offre.prixOriginal && (
                <span className={styles.prixOriginal}>
                  {offre.prixOriginal.toFixed(2)} MAD
                </span>
              )}
              {offre.prix > 0 && (
                <span className={styles.prix}>
                  {offre.prix.toFixed(2)} MAD
                </span>
              )}
              {offre.prix === 0 && (
                <span className={styles.prix}>Special Price</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
