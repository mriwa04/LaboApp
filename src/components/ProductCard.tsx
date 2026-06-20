

import React from 'react';
import type { Produit, BadgeType } from '../types';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

/* ════════════════════════════════════════════════════════════════════════════
   INTERFACE
   ════════════════════════════════════════════════════════════════════════════ */

interface ProductCardProps {
  produit: Produit;  // Les informations du produit à afficher
}

/* ════════════════════════════════════════════════════════════════════════════
   DONNÉES BADGES
   ════════════════════════════════════════════════════════════════════════════ */

/**
 * Couleurs et styles des badges selon leur type
 */
const BADGE_STYLES: Record<Exclude<BadgeType, null>, string> = {
  Nouveau: styles.badgeNouveau,
  'Best-seller': styles.badgeBestseller,
  'Édition limitée': styles.badgeEdition,
  Promo: styles.badgePromo,
};

/* ════════════════════════════════════════════════════════════════════════════
   COMPOSANT
   ════════════════════════════════════════════════════════════════════════════ */

/**
 * ProductCard - Affiche un produit dans une carte
 * Contient:
 * - Image (ou fallback emoji)
 * - Badge (Nouveau, Best-seller, etc.)
 * - Nom du produit
 * - Description courte
 * - Prix (avec prix barré si promo)
 * - Bouton "Ajouter au panier"
 *
 * Au clic sur "Ajouter" → addToCart + toast
 */
export function ProductCard({ produit }: ProductCardProps) {
  // Hook pour ajouter au panier
  const { addToCart } = useCart();

  /* ──────────────────────────────────────────────────────────────────────────
     GESTION DE L'IMAGE
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Affiche un fallback emoji si l'image ne charge pas
   */
  function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
    e.currentTarget.style.display = 'none';
  }

  /* ──────────────────────────────────────────────────────────────────────────
     RENDU
     ────────────────────────────────────────────────────────────────────────── */

  return (
    <div className={styles.card}>
      {/* Container image avec fallback */}
      <div className={styles.imageContainer}>
        <img
          src={produit.imageUrl}
          alt={produit.nom}
          className={styles.image}
          onError={handleImageError}
        />
        <div className={styles.imageFallback}>🍫</div>

        {/* Badge si présent */}
        {produit.badge && (
          <span className={`${styles.badge} ${BADGE_STYLES[produit.badge]}`}>
            {produit.badge}
          </span>
        )}
      </div>

      {/* Contenu de la carte */}
      <div className={styles.content}>
        {/* Nom du produit */}
        <h3 className={styles.name}>{produit.nom}</h3>

        {/* Description courte (optionnelle) */}
        {produit.description && (
          <p className={styles.description}>{produit.description}</p>
        )}

        {/* Prix */}
        <div className={styles.priceSection}>
          {/* Prix barré si en promo */}
          {produit.prixBarre && produit.prixBarre > 0 && (
            <span className={styles.priceCrossed}>
              {produit.prixBarre.toFixed(2)} MAD
            </span>
          )}

          {/* Prix actuel */}
          <span className={styles.price}>
            {produit.prix.toFixed(2)} <span className={styles.currency}>MAD</span>
          </span>
        </div>

        {/* Bouton ajouter au panier */}
        <button
          className={`${styles.addButton} btn-primary`}
          onClick={() => addToCart(produit)}
        >
          🛒 Ajouter
        </button>
      </div>
    </div>
  );
}
