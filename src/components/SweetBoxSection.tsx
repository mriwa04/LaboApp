import { useCart } from '../context/CartContext';
import type { Produit } from '../types';
import styles from './SweetBoxSection.module.css';

export function SweetBoxSection() {
  const { addToCart } = useCart();

  /*DONNÉES DES SWEET BOXES */

  const sweetBoxes: Produit[] = [
    {
      id: 'sweet-box-s',
      nom: 'Sweet Box S',
      description: '3 sweets surprise du chef',
      prix: 89,
      categorie: 'sweet-box',
      imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd37e4b?w=400&h=400&fit=crop',
      badge: 'Nouveau',
      actif: true,
    },
    {
      id: 'sweet-box-m',
      nom: 'Sweet Box M',
      description: '6 sweets surprise + emballage luxe',
      prix: 159,
      categorie: 'sweet-box',
      imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd37e4b?w=400&h=400&fit=crop',
      badge: 'Best-seller',
      actif: true,
    },
    {
      id: 'sweet-box-l',
      nom: 'Sweet Box L',
      description: '10 sweets + 1 boisson spéciale',
      prix: 249,
      categorie: 'sweet-box',
      imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd37e4b?w=400&h=400&fit=crop',
      badge: 'Édition limitée',
      actif: true,
    },
  ];

 
  

  return (
    <section className={styles.section}>
      {/* En-tête */}
      <div className={styles.header}>
        <h2 className={styles.title}>🎁 Sweet Box Mystère</h2>
        <p className={styles.subtitle}>
          Sélection surprise du chef selon la saison
        </p>
      </div>

      {/* Grille des sweet boxes */}
      <div className={styles.grid}>
        {sweetBoxes.map((box) => (
          <div key={box.id} className={styles.card}>
            {/* Image */}
            <div className={styles.imageContainer}>
              <img
                src={box.imageUrl}
                alt={box.nom}
                className={styles.image}
              />
              <div className={styles.imageFallback}>🎁</div>
            </div>

            {/* Contenu */}
            <div className={styles.content}>
              <h3 className={styles.name}>{box.nom}</h3>
              <p className={styles.description}>{box.description}</p>

              {/* Prix */}
              <div className={styles.priceSection}>
                <span className={styles.price}>{box.prix.toFixed(2)}</span>
                <span className={styles.currency}>MAD</span>
              </div>

              {/* Bouton */}
              <button
                className={`${styles.button} btn-primary`}
                onClick={() => addToCart(box)}
              >
                🎁 Commander cette Box
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
