/**Protège les pages selon l'authentification et le rôle utilisateur*/

import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';

/*INTERFACE*/

interface PrivateRouteProps {
  children: ReactNode;          // Le composant à afficher si autorisé
  requiredRole?: UserRole;      // Rôle requis ('admin', 'user', etc.)
}



/**
 * PrivateRoute - Protège une route avec authentification et autorisation
 *
 * Logique:
 * 1. Si chargement en cours → afficher spinner doré
 * 2. Si pas connecté → rediriger vers /login
 * 3. Si rôle requis ne correspond pas → rediriger selon le rôle
 * 4. Sinon → afficher la page demandée
 *
 * Usage dans App.tsx:
 *   <PrivateRoute requiredRole="user">
 *     <MenuPage />
 *   </PrivateRoute>
 */
export function PrivateRoute({ children, requiredRole }: PrivateRouteProps) {
  // Récupérer l'état d'authentification
  const { currentUser, appUser, loading } = useAuth();

  // Pendant le chargement initial de l'authentification
  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner"></div>
      </div>
    );
  }

  //  Pas connecté
  if (!currentUser || !appUser) {
    return <Navigate to="/login" replace />;
  }

  //  Rôle requis ne correspond pas
  if (requiredRole && appUser.role !== requiredRole) {
    // Rediriger vers la page appropriée selon le rôle
    if (appUser.role === 'admin') {
      return <Navigate to="/admin" replace />;
    } else {
      return <Navigate to="/menu" replace />;
    }
  }

  //  Tout est bon → afficher la page
  return <>{children}</>;
}
