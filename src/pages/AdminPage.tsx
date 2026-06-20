

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, auth } from '../firebase/config';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import type { Produit, CategoryType, BadgeType } from '../types';
import { useAllProducts } from '../hooks/useProducts';
import toast from 'react-hot-toast';
import styles from './AdminPage.module.css';



const CATEGORIES: { id: CategoryType; label: string }[] = [
  { id: 'cookies', label: 'Cookies' },
  { id: 'brownies-brookies', label: 'Brownies & Brookies' },
  { id: 'cakes-fondants', label: 'Cakes & Fondants' },
  { id: 'donuts', label: 'Donuts' },
  { id: 'crepes-gaufres', label: 'Crêpes & Gaufres' },
  { id: 'glaces', label: 'Glaces' },
  { id: 'chocolats', label: 'Chocolats' },
  { id: 'boissons-chaudes', label: 'Boissons Chaudes' },
  { id: 'boissons-froides', label: 'Boissons Froides' },
  { id: 'milkshakes', label: 'Milkshakes' },
  { id: 'offres-speciales', label: 'Offres Spéciales' },
  { id: 'sweet-box', label: 'Sweet Box Mystère' },
  { id: 'pairings', label: 'Nos Pairings' },
];

const BADGES: BadgeType[] = [null, 'Nouveau', 'Best-seller', 'Édition limitée', 'Promo'];


export function AdminPage() {
  // State du formulaire d'ajout
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    prix: '',
    prixBarre: '',
    categorie: 'cookies' as CategoryType,
    imageUrl: '',
    badge: null as BadgeType,
    actif: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // State du filtre de catégorie
  const [filterCategorie, setFilterCategorie] = useState<CategoryType | 'all'>(
    'all'
  );

  // Hook pour charger les produits
  const { produits, loading } = useAllProducts();

  // Navigation
  const navigate = useNavigate();

  

  /**
   * Met à jour un champ du formulaire
   */
  function handleInputChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value, type } = e.target;
    const checked =
      type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox'
          ? checked
          : name === 'categorie' || name === 'badge'
            ? (value as any)
            : value,
    }));
  }

  /**
   * Valide les champs obligatoires
   */
  function validerFormulaire(): boolean {
    if (!formData.nom.trim()) {
      toast.error('Veuillez entrer le nom du produit');
      return false;
    }
    if (!formData.prix || parseFloat(formData.prix) <= 0) {
      toast.error('Veuillez entrer un prix valide');
      return false;
    }
    if (!formData.imageUrl.trim()) {
      toast.error('Veuillez entrer une URL d\'image');
      return false;
    }
    return true;
  }

  

  /**
   * Ajoute un nouveau produit en Firestore
   */
  async function handleSubmitForm(e: React.FormEvent) {
    e.preventDefault();

    if (!validerFormulaire()) return;

    try {
      setIsSubmitting(true);

      // Ne pas inclure l'ID ici - Firestore génère son propre ID
      const nouveauProduit = {
        nom: formData.nom,
        description: formData.description,
        prix: parseFloat(formData.prix),
        prixBarre: formData.prixBarre ? parseFloat(formData.prixBarre) : null,
        categorie: formData.categorie,
        imageUrl: formData.imageUrl,
        badge: formData.badge,
        actif: formData.actif,
        createdAt: serverTimestamp(),
      };

      // Ajouter à Firestore
      const produitsRef = collection(db, 'produits');
      const docRef = await addDoc(produitsRef, nouveauProduit);

      console.log('Produit créé:', docRef.id);

      toast.success(`✅ ${formData.nom} ajouté avec succès !`);

      // Réinitialiser le formulaire
      setFormData({
        nom: '',
        description: '',
        prix: '',
        prixBarre: '',
        categorie: 'cookies',
        imageUrl: '',
        badge: null,
        actif: true,
      });
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors de l\'ajout du produit');
    } finally {
      setIsSubmitting(false);
    }
  }

 

  /**
   * Supprime un produit après confirmation
   */
  async function handleDeleteProduct(id: string, nom: string) {
    if (!id || id.trim() === '') {
      toast.error('❌ ID du produit invalide - impossible de supprimer');
      console.error('Tentative de suppression avec un ID vide');
      return;
    }
    
    if (!window.confirm(`Êtes-vous sûr de vouloir supprimer "${nom}" ?`)) {
      return;
    }

    try {
      const produitRef = doc(db, 'produits', id);
      await deleteDoc(produitRef);
      toast.success(`🗑️ ${nom} supprimé`);
    } catch (error) {
      console.error('Erreur suppression:', error);
      toast.error('Erreur lors de la suppression');
    }
  }



  /**
   * Déconnecte l'admin
   */
  async function handleLogout() {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors de la déconnexion');
    }
  }



  const produitsFiltres =
    filterCategorie === 'all'
      ? produits
      : produits.filter((p) => p.categorie === filterCategorie);

  
      

  return (
    <div className={styles.container}>
      {/* Navbar admin */}
      <div className={styles.navbar}>
        <div className={styles.navContent}>
          <h1 className={styles.navTitle}>🍫 Admin Panel</h1>
          <button
            className={styles.logoutBtn}
            onClick={handleLogout}
            title="Déconnexion"
          >
            🚪 Déconnexion
          </button>
        </div>
      </div>

      {/* Contenu */}
      <div className={styles.content}>
        {/* Formulaire d'ajout */}
        <section className={styles.addSection}>
          <h2 className={styles.sectionTitle}>➕ Ajouter un Produit</h2>

          <form onSubmit={handleSubmitForm} className={styles.form}>
            <div className={styles.formGrid}>
              {/* Nom */}
              <div className={styles.formGroup}>
                <label htmlFor="nom">Nom *</label>
                <input
                  id="nom"
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  placeholder="Nom du produit"
                  disabled={isSubmitting}
                />
              </div>

              {/* Catégorie */}
              <div className={styles.formGroup}>
                <label htmlFor="categorie">Catégorie *</label>
                <select
                  id="categorie"
                  name="categorie"
                  value={formData.categorie}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Prix */}
              <div className={styles.formGroup}>
                <label htmlFor="prix">Prix (MAD) *</label>
                <input
                  id="prix"
                  type="number"
                  name="prix"
                  value={formData.prix}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  disabled={isSubmitting}
                />
              </div>

              {/* Prix barré */}
              <div className={styles.formGroup}>
                <label htmlFor="prixBarre">Prix barré (optionnel)</label>
                <input
                  id="prixBarre"
                  type="number"
                  name="prixBarre"
                  value={formData.prixBarre}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  disabled={isSubmitting}
                />
              </div>

              {/* Badge */}
              <div className={styles.formGroup}>
                <label htmlFor="badge">Badge</label>
                <select
                  id="badge"
                  name="badge"
                  value={formData.badge || ''}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                >
                  <option value="">Aucun</option>
                  <option value="Nouveau">Nouveau</option>
                  <option value="Best-seller">Best-seller</option>
                  <option value="Édition limitée">Édition limitée</option>
                  <option value="Promo">Promo</option>
                </select>
              </div>

              {/* Actif */}
              <div className={styles.formGroup}>
                <label htmlFor="actif">
                  <input
                    id="actif"
                    type="checkbox"
                    name="actif"
                    checked={formData.actif}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                  />
                  Produit actif
                </label>
              </div>
            </div>

            {/* Description */}
            <div className={styles.formGroup}>
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Courte description du produit"
                disabled={isSubmitting}
              ></textarea>
            </div>

            {/* URL image */}
            <div className={styles.formGroup}>
              <label htmlFor="imageUrl">URL de l'image *</label>
              <input
                id="imageUrl"
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleInputChange}
                placeholder="https://..."
                disabled={isSubmitting}
              />
              <small>
                Exemple: https://images.unsplash.com/...
              </small>
            </div>

            {/* Bouton soumettre */}
            <button
              type="submit"
              className={`${styles.submitBtn} btn-primary`}
              disabled={isSubmitting}
            >
              {isSubmitting ? '⏳ Ajout...' : '✅ Ajouter le produit'}
            </button>
          </form>
        </section>

        {/* Section des produits */}
        <section className={styles.productsSection}>
          <h2 className={styles.sectionTitle}>📦 Produits ({produits.length})</h2>

          {/* Filtre catégorie */}
          <div className={styles.filterSection}>
            <label htmlFor="filterCategorie">Filtrer par catégorie:</label>
            <select
              id="filterCategorie"
              value={filterCategorie}
              onChange={(e) => setFilterCategorie(e.target.value as any)}
            >
              <option value="all">Toutes les catégories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Loading */}
          {loading && (
            <div className={styles.loadingCenter}>
              <div className={styles.spinner}></div>
            </div>
          )}

          {/* Tableau */}
          {!loading && produitsFiltres.length > 0 && (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Nom</th>
                    <th>Catégorie</th>
                    <th>Prix</th>
                    <th>Badge</th>
                    <th>Actif</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {produitsFiltres.map((produit) => (
                    <tr key={produit.id}>
                      <td>
                        <img
                          src={produit.imageUrl}
                          alt={produit.nom}
                          className={styles.productImage}
                          onError={(e) => (e.currentTarget.style.display = 'none')}
                        />
                      </td>
                      <td className={styles.productName}>{produit.nom}</td>
                      <td>{produit.categorie}</td>
                      <td>
                        {produit.prixBarre && (
                          <span className={styles.crossedPrice}>
                            {produit.prixBarre}
                          </span>
                        )}{' '}
                        {produit.prix} MAD
                      </td>
                      <td>{produit.badge || '—'}</td>
                      <td>
                        <span className={styles.badge}>
                          {produit.actif ? '✅' : '❌'}
                        </span>
                      </td>
                      <td>
                        <button
                          className={styles.deleteBtn}
                          onClick={() =>
                            handleDeleteProduct(produit.id, produit.nom)
                          }
                          title="Supprimer"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Aucun produit */}
          {!loading && produitsFiltres.length === 0 && (
            <div className={styles.emptyState}>
              <p>Aucun produit trouvé</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
