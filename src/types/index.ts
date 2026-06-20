
/*AUTHENTIFICATION & UTILISATEURS
 */

/** Rôles possibles dans l'application */
export type UserRole = 'admin' | 'user';

/** Représente un utilisateur connecté */
export interface AppUser {
  uid: string;              // ID Firebase unique
  email: string;            // Email de connexion
  prenom: string;           // Prénom du client
  role: UserRole;           // 'admin' ou 'user'
}



/** Types de catégories disponibles dans le menu */
export type CategoryType =
  | 'cookies'
  | 'brownies-brookies'
  | 'cakes-fondants'
  | 'donuts'
  | 'crepes-gaufres'
  | 'glaces'
  | 'chocolats'
  | 'boissons-chaudes'
  | 'boissons-froides'
  | 'milkshakes'
  | 'offres-speciales'
  | 'sweet-box'
  | 'pairings';



/** Types de badges affichés sur les cartes produits */
export type BadgeType =
  | 'Nouveau'
  | 'Best-seller'
  | 'Édition limitée'
  | 'Promo'
  | null;



/** Un produit du menu (cookie, brownie, boisson, etc.) */
export interface Produit {
  id: string;               // ID unique Firestore
  nom: string;              // Nom du produit (ex: "Cookie Nutella Deluxe")
  description?: string;     // Courte description (optionnelle)
  prix: number;             // Prix en MAD
  prixBarre?: number | null; // Ancien prix si en promotion
  categorie: CategoryType;  // Catégorie du produit
  imageUrl: string;         // Lien URL de l'image (libre de droit)
  badge: BadgeType;         // Badge optionnel (Nouveau, Promo, etc.)
  actif: boolean;           // false = caché aux clients, true = affiché
  createdAt?: unknown;      // Timestamp Firebase de création
}



/** Un article dans le panier (produit + quantité) */
export interface CartItem {
  produit: Produit;         // Les infos du produit
  quantite: number;         // Nombre d'exemplaires
}



/** Un article sauvegardé dans une commande Firestore */
export interface CommandeArticle {
  nom: string;              // Nom du produit commandé
  prix: number;             // Prix unitaire au moment de la commande
  quantite: number;         // Nombre d'articles
  sousTotal: number;        // prix × quantite
}

/** Une commande client sauvegardée en Firestore */
export interface Commande {
  id?: string;              // ID unique Firestore
  userId: string;           // UID du client qui a commandé
  clientPrenom: string;     // Prénom fourni par le client
  clientTel: string;        // Téléphone de livraison
  clientAdresse: string;    // Adresse de livraison
  note?: string;            // Note optionnelle du client
  articles: CommandeArticle[]; // Liste des articles commandés
  total: number;            // Total en MAD
  statut: 'en_attente' | 'confirmee' | 'livree'; // Statut de la commande
  modePaiement: 'À la livraison'; // Seul mode accepté
  createdAt?: unknown;      // Timestamp Firebase
}



/** Une Sweet Box Mystère avec ses articles */
export interface SweetBox {
  id: string;               // 's', 'm', 'l'
  nom: string;              // "Sweet Box S"
  description: string;      // "3 sweets surprise"
  prix: number;             // Prix en MAD
  emoji: string;            // "🎁"
}

/** Un pairing (combo sweet + boisson) */
export interface Pairing {
  id: string;               // ID unique
  nom: string;              // Ex: "Brownie + Latte"
  emoji1: string;           // 🍫
  emoji2: string;           // ☕
  prixSeule: number;        // Prix si achetés séparément
  prixCombo: number;        // Prix du combo (réduit)
  economie: number;         // Montant économisé
}

/** Une offre spéciale */
export interface Offre {
  id: string;               // ID unique
  nom: string;              // "Duo Cookie + Boisson"
  prix: number;             // Prix de l'offre
  prixOriginal?: number;    // Prix sans l'offre
  reduction?: number;       // Pourcentage de réduction
  emoji: string;            // 🎉
}
