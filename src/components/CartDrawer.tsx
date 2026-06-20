

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Commande, CommandeArticle } from '../types';
import toast from 'react-hot-toast';
import styles from './CartDrawer.module.css';

/**
 * CartDrawer - Panier latéral
 * Affiche:
 * - Les articles du panier
 * - Options pour modifier les quantités
 * - Formulaire de commande (prénom, tel, adresse, note)
 * - Bouton "Passer la commande"
 *
 * Validations avant commande:
 * - Prénom rempli
 * - Téléphone rempli
 * - Adresse remplie
 *
 * Après succès:
 * - Sauvegarder en Firestore
 * - Vider le panier
 * - Fermer le drawer
 * - Afficher modal de confirmation
 */
export function CartDrawer() {
  // Contextes
  const { items, totalPrice, isOpen, closeCart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { appUser } = useAuth();

  // State du formulaire
  const [formData, setFormData] = useState({
    clientPrenom: appUser?.prenom || '',
    clientTel: '',
    clientAdresse: '',
    note: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ──────────────────────────────────────────────────────────────────────────
     GESTION DU FORMULAIRE
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Met à jour un champ du formulaire
   */
  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  /**
   * Valide les données obligatoires
   */
  function validerFormulaire(): boolean {
    if (!formData.clientPrenom.trim()) {
      toast.error('Veuillez entrer votre prénom');
      return false;
    }
    if (!formData.clientTel.trim()) {
      toast.error('Veuillez entrer votre téléphone');
      return false;
    }
    if (!formData.clientAdresse.trim()) {
      toast.error('Veuillez entrer votre adresse de livraison');
      return false;
    }
    return true;
  }

  /* ──────────────────────────────────────────────────────────────────────────
     SOUMETTRE LA COMMANDE
     ────────────────────────────────────────────────────────────────────────── */

  /**
   * Crée la commande et la sauvegarde en Firestore
   */
  async function handleSubmitOrder(e: React.FormEvent) {
    e.preventDefault();

    if (!validerFormulaire() || !appUser) return;

    try {
      setIsSubmitting(true);

      // Préparer les articles de la commande
      const articles: CommandeArticle[] = items.map((item) => ({
        nom: item.produit.nom,
        prix: item.produit.prix,
        quantite: item.quantite,
        sousTotal: item.produit.prix * item.quantite,
      }));

      // Créer l'objet Commande
      const commande: Commande = {
        userId: appUser.uid,
        clientPrenom: formData.clientPrenom,
        clientTel: formData.clientTel,
        clientAdresse: formData.clientAdresse,
        note: formData.note || undefined,
        articles,
        total: totalPrice,
        statut: 'en_attente',
        modePaiement: 'À la livraison',
        createdAt: serverTimestamp(),
      };

      // Sauvegarder en Firestore
      const commandesRef = collection(db, 'commandes');
      const docRef = await addDoc(commandesRef, commande);

      console.log('Commande créée:', docRef.id);

      // Afficher modal de confirmation
      const confirmText = `
        ✅ Merci ${formData.clientPrenom} !
        
        Votre commande a été reçue.
        Livraison prévue: 15-20 minutes
        
        Paiement: À la livraison 💳
      `;
      toast.success(confirmText, { duration: 5000 });

      // Vider le panier et fermer le drawer
      clearCart();
      closeCart();

      // Réinitialiser le formulaire
      setFormData({
        clientPrenom: appUser.prenom,
        clientTel: '',
        clientAdresse: '',
        note: '',
      });
    } catch (error) {
      console.error('Erreur lors de la commande:', error);
      toast.error('Erreur lors de la création de la commande');
    } finally {
      setIsSubmitting(false);
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
     RENDU
     ────────────────────────────────────────────────────────────────────────── */

  return (
    <>
      {/* Overlay pour fermer le drawer */}
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={closeCart}
        ></div>
      )}

      {/* Le drawer lui-même */}
      <div className={`${styles.drawer} ${isOpen ? styles.open : ''}`}>
        {/* En-tête */}
        <div className={styles.header}>
          <h2 className={styles.title}>Mon Panier 🛒</h2>
          <button
            className={styles.closeButton}
            onClick={closeCart}
            aria-label="Fermer le panier"
          >
            ✕
          </button>
        </div>

        {/* Contenu du panier */}
        <div className={styles.content}>
          {items.length === 0 ? (
            // Panier vide
            <div className={styles.empty}>
              <p>Votre panier est vide 🛒</p>
            </div>
          ) : (
            <>
              {/* Liste des articles */}
              <div className={styles.items}>
                {items.map((item) => (
                  <div key={item.produit.id} className={styles.cartItem}>
                    {/* Image du produit */}
                    <img
                      src={item.produit.imageUrl}
                      alt={item.produit.nom}
                      className={styles.itemImage}
                      onError={(e) => (e.currentTarget.style.display = 'none')}
                    />

                    {/* Infos du produit */}
                    <div className={styles.itemInfo}>
                      <h4 className={styles.itemName}>{item.produit.nom}</h4>
                      <p className={styles.itemPrice}>
                        {item.produit.prix.toFixed(2)} MAD
                      </p>
                    </div>

                    {/* Contrôles de quantité */}
                    <div className={styles.quantityControl}>
                      <button
                        className={styles.quantityBtn}
                        onClick={() =>
                          updateQuantity(item.produit.id, item.quantite - 1)
                        }
                      >
                        −
                      </button>
                      <span className={styles.quantity}>{item.quantite}</span>
                      <button
                        className={styles.quantityBtn}
                        onClick={() =>
                          updateQuantity(item.produit.id, item.quantite + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    {/* Bouton supprimer */}
                    <button
                      className={styles.deleteBtn}
                      onClick={() => removeFromCart(item.produit.id)}
                      title="Supprimer"
                    >
                      🗑️
                    </button>

                    {/* Sous-total */}
                    <div className={styles.subtotal}>
                      {(item.produit.prix * item.quantite).toFixed(2)} MAD
                    </div>
                  </div>
                ))}
              </div>

              {/* Séparateur */}
              <div className={styles.divider}></div>

              {/* Total */}
              <div className={styles.total}>
                <span>Total:</span>
                <span className={styles.totalAmount}>
                  {totalPrice.toFixed(2)} MAD
                </span>
              </div>

              <div className={styles.paymentNote}>
                💳 Paiement à la livraison
              </div>

              {/* Formulaire de commande */}
              <form onSubmit={handleSubmitOrder} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="clientPrenom">Prénom *</label>
                  <input
                    id="clientPrenom"
                    type="text"
                    name="clientPrenom"
                    value={formData.clientPrenom}
                    onChange={handleInputChange}
                    placeholder="Votre prénom"
                    disabled={isSubmitting}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="clientTel">Téléphone *</label>
                  <input
                    id="clientTel"
                    type="tel"
                    name="clientTel"
                    value={formData.clientTel}
                    onChange={handleInputChange}
                    placeholder="Votre téléphone"
                    disabled={isSubmitting}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="clientAdresse">Adresse de livraison *</label>
                  <input
                    id="clientAdresse"
                    type="text"
                    name="clientAdresse"
                    value={formData.clientAdresse}
                    onChange={handleInputChange}
                    placeholder="Votre adresse"
                    disabled={isSubmitting}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="note">Note (optionnel)</label>
                  <textarea
                    id="note"
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    placeholder="Ex: Sans chocolat, très sucré..."
                    disabled={isSubmitting}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`${styles.submitBtn} btn-primary`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? '⏳ Création...' : '✅ Passer la commande'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}
