/**
Définit toutes les routes de l'application*/

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { PrivateRoute } from './routes/PrivateRoute';

// Pages
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { MenuPage } from './pages/MenuPage';
import { AdminPage } from './pages/AdminPage';

// Styles globaux
import './styles/global.css';
import { Toaster } from 'react-hot-toast';

/**
 * App - Composant racine de l'application
 * 
 * Structure:
 * 1. Router (React Router) pour la navigation
 * 2. AuthProvider pour l'authentification
 * 3. CartProvider pour le panier
 * 4. Routes avec protections selon le rôle
 * 
 * Routes publiques:
 * - /login → LoginPage
 * - /register → RegisterPage
 * 
 * Routes protégées:
 * - /menu → MenuPage (rôle: user)
 * - /admin → AdminPage (rôle: admin)
 * 
 * Redirection par défaut: /login
 */
export function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Routes>
            

            {/* Page de connexion */}
            <Route path="/login" element={<LoginPage />} />

            {/* Page d'inscription */}
            <Route path="/register" element={<RegisterPage />} />

            

            {/* Menu client (rôle: user) */}
            <Route
              path="/menu"
              element={
                <PrivateRoute requiredRole="user">
                  <MenuPage />
                </PrivateRoute>
              }
            />

            {/* Panel admin (rôle: admin) */}
            <Route
              path="/admin"
              element={
                <PrivateRoute requiredRole="admin">
                  <AdminPage />
                </PrivateRoute>
              }
            />

            {/** Redirections par défaut */}

            {/* Racine → login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Route inconnue → login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>

          {/* Toast notifications (react-hot-toast) */}
          <Toaster position="top-right" />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
