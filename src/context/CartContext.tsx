

import React, { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Produit } from '../types';
import toast from 'react-hot-toast';



/** Interface du contexte du panier */
interface CartContextType {
  // État du panier
  items: CartItem[];          // Articles dans le panier
  isOpen: boolean;            // Drawer du panier ouvert ou fermé

  // Calculs
  totalItems: number;         // Nombre total d'articles 
  totalPrice: number;         // Prix total

  // Opérations sur le panier
  addToCart: (produit: Produit, quantite?: number) => void;
  removeFromCart: (produitId: string) => void;
  updateQuantity: (produitId: string, quantite: number) => void;
  clearCart: () => void;

  // Gestion du drawer
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

/* CRÉATION DU CONTEXTE*/

export const CartContext = createContext<CartContextType | undefined>(undefined);

/*CONSTANTES*/

/** Clé localStorage où on sauvegarde le panier */
const CART_STORAGE_KEY = 'labo-sucre-cart';

/*PROVIDER (FOURNISSEUR DE CONTEXTE)*/

interface CartProviderProps {
  children: ReactNode;
}

/**
 * CartProvider - Wrapp l'app et fournit le panier à tous les composants
 * Persiste les données en localStorage
 */
export function CartProvider({ children }: CartProviderProps) {
  // États
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  /*INITIALISATION - Charger le panier depuis localStorage*/

  useEffect(() => {
    // Au démarrage, restaurer le panier sauvegardé
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setItems(parsed);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du panier:', error);
    }
  }, []);

  /*PERSISTANCE - Sauvegarder le panier à chaque changement */

  useEffect(() => {
    // Chaque fois que items change → sauvegarder en localStorage
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);


  /**
   * Nombre total d'articles dans le panier
   * Utile pour le badge dans la navbar
   */
  const totalItems = items.reduce((acc, item) => acc + item.quantite, 0);

  /**
   * Somme de (prix × quantité) pour tous les articles
   */
  const totalPrice = items.reduce(
    (acc, item) => acc + item.produit.prix * item.quantite,
    0
  );

  /*  AJOUTER AU PANIER */

  /**
   * Ajoute un produit au panier ou augmente sa quantité
   * @param produit - Le produit à ajouter
   * @param quantite - Quantité (défaut: 1)
   */
  function addToCart(produit: Produit, quantite: number = 1): void {
    setItems((prevItems) => {
      // Vérifier si le produit est déjà dans le panier
      const existingItem = prevItems.find((item) => item.produit.id === produit.id);

      if (existingItem) {
        // Le produit existe → incrémenter sa quantité
        toast.success(`🍪 ${produit.nom} (+${quantite})`);
        return prevItems.map((item) =>
          item.produit.id === produit.id
            ? { ...item, quantite: item.quantite + quantite }
            : item
        );
      } else {
        // Nouveau produit → l'ajouter
        toast.success(`🛒 ${produit.nom} ajouté !`);
        return [...prevItems, { produit, quantite }];
      }
    });

    // Ouvrir le panier automatiquement pour montrer l'ajout
    openCart();
  }

  /*SUPPRIMER DU PANIER */

  /**
   * Supprime complètement un article du panier
   * @param produitId - ID du produit à supprimer
   */
  function removeFromCart(produitId: string): void {
    setItems((prevItems) => {
      const item = prevItems.find((i) => i.produit.id === produitId);
      if (item) {
        toast.success(`🗑️ ${item.produit.nom} supprimé`);
      }
      return prevItems.filter((item) => item.produit.id !== produitId);
    });
  }

  /* MODIFIER LA QUANTITÉ*/

  /**
   * Change la quantité d'un produit
   * Si quantité devient 0 ou moins → supprimer l'article
   * @param produitId - ID du produit
   * @param quantite - Nouvelle quantité
   */
  function updateQuantity(produitId: string, quantite: number): void {
    if (quantite <= 0) {
      removeFromCart(produitId);
    } else {
      setItems((prevItems) =>
        prevItems.map((item) =>
          item.produit.id === produitId ? { ...item, quantite } : item
        )
      );
    }
  }

  /* vider le panier */

  /**
   * Vide complètement le panier
   * Appelé après une commande réussie
   */
  function clearCart(): void {
    setItems([]);
    toast.success('🗑️ Panier vidé');
  }

  /* GESTION DU DRAWER */

  /**
   * Bascule l'état d'ouverture du drawer
   */
  function toggleCart(): void {
    setIsOpen((prev) => !prev);
  }

  /**
   * Ouvre le drawer du panier
   */
  function openCart(): void {
    setIsOpen(true);
  }

  /**
   * Ferme le drawer du panier
   */
  function closeCart(): void {
    setIsOpen(false);
  }

  /*FOURNIR LE CONTEXTE*/


  const value: CartContextType = {
    items,
    isOpen,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}


/**
 * Hook personnalisé pour accéder au contexte du panier
 * Usage: const { items, addToCart, totalPrice } = useCart();
 */
export function useCart() {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error('useCart doit être utilisé à l\'intérieur d\'CartProvider');
  }
  return context;
}
