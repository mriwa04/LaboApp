/**
HOOK - RÉCUPÉRATION DES PRODUITS         
Charge les produits de Firestore en temps réel */

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Produit, CategoryType } from '../types';



/** État retourné par le hook useProducts */
interface UseProductsReturn {
  produits: Produit[];        // Liste des produits
  loading: boolean;           // true pendant le chargement
  error: string | null;       // Message d'erreur si problème
}

/*HOOK USEPRODUCTS */

/**
 * Hook pour charger les produits d'une catégorie
 * Écoute les changements en temps réel via Firestore
 *
 * @param categorie - ID de la catégorie (ex: 'cookies', 'brownies-brookies')
 *                    Si null → charge tous les produits actifs
 * @returns { produits, loading, error }
 *
 * Exemple d'usage:
 *   const { produits, loading } = useProducts('cookies');
 */
export function useProducts(categorie?: CategoryType | null): UseProductsReturn {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setLoading(true);
      setError(null);

      // Référence à la collection 'produits'
      const produitsRef = collection(db, 'produits');

      // Construire la requête
      let q;
      if (categorie) {
        // Filtrer par catégorie ET produits actifs
        q = query(
          produitsRef,
          where('actif', '==', true),
          where('categorie', '==', categorie)
        );
      } else {
        // Charger tous les produits actifs
        q = query(produitsRef, where('actif', '==', true));
      }

      // Écouter les changements en temps réel
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          // Convertir les documents Firestore en objets TypeScript
          const data = snapshot.docs.map((doc) => {
            console.log('Document Firestore:', 'ID=', doc.id, 'Data:', doc.data());
            const source = doc.data();
            // Créer l'objet Produit en utilisant toujours doc.id, jamais source.id
            const produit: Produit = {
              id: doc.id, // Utiliser toujours l'ID du document Firestore
              nom: source.nom,
              description: source.description,
              prix: source.prix,
              prixBarre: source.prixBarre ?? null,
              categorie: source.categorie,
              imageUrl: source.imageUrl,
              badge: source.badge ?? null,
              actif: source.actif,
              createdAt: source.createdAt,
            };
            console.log('Produit chargé:', produit.nom, 'ID:', produit.id);
            return produit;
          });

          // Trier les produits par date de création (les plus récents d'abord)
          data.sort((a, b) => {
            const timestampA = a.createdAt as any;
            const timestampB = b.createdAt as any;
            if (timestampA && timestampB) {
              return timestampB.seconds - timestampA.seconds;
            }
            return 0;
          });

          setProduits(data);
          setLoading(false);
        },
        (err) => {
          console.error('Erreur lors du chargement des produits:', err);
          setError('Impossible de charger les produits');
          setLoading(false);
        }
      );

      // Nettoyer l'écoute quand le composant est démonté
      return () => unsubscribe();
    } catch (err) {
      console.error('Erreur:', err);
      setError('Une erreur est survenue');
      setLoading(false);
    }
  }, [categorie]);

  return { produits, loading, error };
}

/*HOOK USEALLPRODUCTS
 */

/**
 * Hook pour charger TOUS les produits (y compris inactifs)
 * Utilisé uniquement pour la page admin
 */
export function useAllProducts(): UseProductsReturn {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setLoading(true);
      setError(null);

      const produitsRef = collection(db, 'produits');

      // Pas de filtre → tous les produits
      const unsubscribe = onSnapshot(
        produitsRef,
        (snapshot) => {
          const data = snapshot.docs.map((doc) => {
            const source = doc.data();
            // Créer l'objet Produit en utilisant toujours doc.id, jamais source.id
            const produit: Produit = {
              id: doc.id, // Utiliser toujours l'ID du document Firestore
              nom: source.nom,
              description: source.description,
              prix: source.prix,
              prixBarre: source.prixBarre ?? null,
              categorie: source.categorie,
              imageUrl: source.imageUrl,
              badge: source.badge ?? null,
              actif: source.actif,
              createdAt: source.createdAt,
            };
            console.log('Produit admin chargé:', produit.nom, 'ID:', produit.id);
            return produit;
          });

          // Trier par date de création (récents d'abord)
          data.sort((a, b) => {
            const timestampA = a.createdAt as any;
            const timestampB = b.createdAt as any;
            if (timestampA && timestampB) {
              return timestampB.seconds - timestampA.seconds;
            }
            return 0;
          });

          setProduits(data);
          setLoading(false);
        },
        (err) => {
          console.error('Erreur:', err);
          setError('Impossible de charger les produits');
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error('Erreur:', err);
      setError('Une erreur est survenue');
      setLoading(false);
    }
  }, []);

  return { produits, loading, error };
}
