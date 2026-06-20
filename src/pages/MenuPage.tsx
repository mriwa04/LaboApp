
import { useState } from 'react';
import type { CategoryType } from '../types';
import { useProducts } from '../hooks/useProducts';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { ProductCard } from '../components/ProductCard';
import { CartDrawer } from '../components/CartDrawer';
import { SweetBoxSection } from '../components/SweetBoxSection';
import { PairingsSection } from '../components/PairingsSection';
import { OffresSection } from '../components/OffresSection';
import { Footer } from '../components/Footer';
import styles from './MenuPage.module.css';


export function MenuPage() {
  // État de la catégorie active
  const [activeCategory, setActiveCategory] = useState<CategoryType | null>(null);

  // Charger les produits en fonction de la catégorie sélectionnée
  const { produits, loading, error } = useProducts(activeCategory);

 

  return (
    <div className={styles.container}>
      {/* Navbar sticky */}
      <Navbar />

      {/* Main layout avec sidebar */}
      <div className={styles.mainLayout}>
        {/* Sidebar (catégories) */}
        <Sidebar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Contenu principal */}
        <main className={styles.mainContent}>
          {/* Sections spéciales selon la catégorie */}
          {activeCategory === 'sweet-box' && (
            <>
              <SweetBoxSection />
              <Footer />
            </>
          )}

          {activeCategory === 'pairings' && (
            <>
              <PairingsSection />
              <Footer />
            </>
          )}

          {activeCategory === 'offres-speciales' && (
            <>
              <OffresSection />
              <Footer />
            </>
          )}

          {/* Grille de produits régulière */}
          {activeCategory && 
            activeCategory !== 'sweet-box' && 
            activeCategory !== 'pairings' && 
            activeCategory !== 'offres-speciales' && (
            <div className={styles.contentWrapper}>
              {/* En-tête de la section */}
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                  📦 {getCategoryLabel(activeCategory)}
                </h2>
              </div>

              {/* État de chargement */}
              {loading && (
                <div className={styles.loadingCenter}>
                  <div className={styles.spinner}></div>
                </div>
              )}

              {/* Erreur */}
              {error && (
                <div className={styles.error}>
                  <p>Erreur lors du chargement: {error}</p>
                </div>
              )}

              {/* Grille de produits */}
              {!loading && produits.length > 0 && (
                <div className={styles.productsGrid}>
                  {produits.map((produit) => (
                    <ProductCard key={produit.id} produit={produit} />
                  ))}
                </div>
              )}

              {/* Aucun produit */}
              {!loading && produits.length === 0 && (
                <div className={styles.emptyState}>
                  <p>Aucun produit disponible dans cette catégorie</p>
                </div>
              )}
            </div>
          )}

          {/* Page d'accueil si aucune catégorie sélectionnée */}
          {!activeCategory && (
            <div className={styles.contentWrapper}>
              <div className={styles.welcomeSection}>
                <h2 className={styles.welcomeTitle}>Bienvenue au Labo Sucré</h2>
                <p className={styles.welcomeSubtitle}>
                  Sélectionnez une catégorie à gauche pour explorer notre menu
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Panier latéral */}
      <CartDrawer />
    </div>
  );
}



/**
 * Retourne le label lisible d'une catégorie
 */
function getCategoryLabel(category: CategoryType): string {
  const labels: Record<CategoryType, string> = {
    cookies: '🍪 Cookies',
    'brownies-brookies': '🍫 Brownies & Brookies',
    'cakes-fondants': '🎂 Cakes & Fondants',
    donuts: '🍩 Donuts',
    'crepes-gaufres': '🧇 Crêpes & Gaufres',
    glaces: '🍦 Glaces',
    chocolats: '🍫 Chocolats',
    'boissons-chaudes': '☕ Boissons Chaudes',
    'boissons-froides': '🧃 Boissons Froides',
    milkshakes: '🥤 Milkshakes',
    'offres-speciales': '⭐ Offres Spéciales',
    'sweet-box': '🎁 Sweet Box Mystère',
    pairings: '🤝 Nos Pairings',
  };
  return labels[category];
}
