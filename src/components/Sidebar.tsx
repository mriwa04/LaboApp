
import React, { useState } from 'react';
import type { CategoryType } from '../types';
import styles from './Sidebar.module.css';

/*INTERFACE*/

interface SidebarProps {
  activeCategory: CategoryType | null;  // Catégorie actuellement sélectionnée
  onSelectCategory: (category: CategoryType | null) => void; // Callback au clic
}

/* DONNÉES */

/**
 * Liste de toutes les catégories du menu
 * Chaque catégorie a:
 * - id: identifiant unique
 * - emoji: icône décorative
 * - label: nom affiché
 */
const CATEGORIES = [
  { id: 'cookies' as CategoryType, emoji: '🍪', label: 'Cookies' },
  { id: 'brownies-brookies' as CategoryType, emoji: '🍫', label: 'Brownies & Brookies' },
  { id: 'cakes-fondants' as CategoryType, emoji: '🎂', label: 'Cakes & Fondants' },
  { id: 'donuts' as CategoryType, emoji: '🍩', label: 'Donuts' },
  { id: 'crepes-gaufres' as CategoryType, emoji: '🧇', label: 'Crêpes & Gaufres' },
  { id: 'glaces' as CategoryType, emoji: '🍦', label: 'Glaces' },
  { id: 'chocolats' as CategoryType, emoji: '🍫', label: 'Chocolats' },
  { id: 'boissons-chaudes' as CategoryType, emoji: '☕', label: 'Boissons Chaudes' },
  { id: 'boissons-froides' as CategoryType, emoji: '🧃', label: 'Boissons Froides' },
  { id: 'milkshakes' as CategoryType, emoji: '🥤', label: 'Milkshakes' },
  { id: 'offres-speciales' as CategoryType, emoji: '⭐', label: 'Offres Spéciales' },
  { id: 'sweet-box' as CategoryType, emoji: '🎁', label: 'Sweet Box Mystère' },
  { id: 'pairings' as CategoryType, emoji: '🤝', label: 'Nos Pairings' },
];

/*COMPOSANT */

/**
 * Sidebar - Menu de catégories
 * Affiches les catégories en colonne
 * Au clic sur une catégorie → affiche les produits de cette catégorie
 */
export function Sidebar({ activeCategory, onSelectCategory }: SidebarProps) {
  // État pour le mobile (burger menu)
  const [isOpen, setIsOpen] = useState(false);



  /**
   * Gère le clic sur une catégorie
   */
  function handleSelectCategory(categoryId: CategoryType) {
    onSelectCategory(categoryId);
    // Fermer le menu mobile après sélection
    if (isOpen) {
      setIsOpen(false);
    }
  }

  /*RENDU */

  return (
    <>
      {/* Bouton burger pour mobile */}
      <button
        className={styles.burgerMenu}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu catégories"
      >
        ☰
      </button>

      {/* Overlay mobile */}
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        {/* En-tête */}
        <div className={styles.header}>
          <h2 className={styles.title}>Menu</h2>
          <button
            className={styles.closeButton}
            onClick={() => setIsOpen(false)}
            aria-label="Fermer le menu"
          >
            ✕
          </button>
        </div>

        {/* Liste des catégories */}
        <nav className={styles.categories}>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              className={`${styles.categoryItem} ${
                activeCategory === category.id ? styles.active : ''
              }`}
              onClick={() => handleSelectCategory(category.id)}
            >
              <span className={styles.emoji}>{category.emoji}</span>
              <span className={styles.label}>{category.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
