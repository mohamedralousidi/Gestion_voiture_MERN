import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

import Navbar from './composants/Navbar';
import Layout from './composants/Layout';
import PrivateRoute from './composants/PrivateRoute';

import Accueil from './pages/Acceuil';
import Voitures from './pages/Voitures';
import Login from './pages/Login';
import DashboardClient from './pages/DashboardClient';
import DashboardAdmin from './pages/DashboardAdmin';
import Profil from './pages/Profil';
import MotDePasseOublie from './pages/MotDePasseOublie';
import Register from './pages/Register';
import Reservations from './pages/Reservations';
import VoituresListePage from './pages/voitures/VoituresListePage';
import AjouterVoiturePage from './pages/voitures/AjouterVoiturePage';
import ModifierVoiturePage from './pages/voitures/ModifierVoiturePage';
import VoitureDetailsPage from './pages/voitures/VoitureDetailsPage';
import MesReservations from './pages/mesReservations';
import './App.css';

export default function App() {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      {/* Affiche la navbar uniquement si l'utilisateur n'est pas admin */}
      {user?.role !== 'admin' && <Navbar user={user} onLogout={handleLogout} />}

      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<Accueil />} />
        <Route path="/voitures" element={<Voitures user={user} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<MotDePasseOublie />} />

        {/* Route réservée pour les réservations */}
        <Route path="/mes-reservations" element={<MesReservations />} />
        <Route path="/reservations/:voitureId" element={<Reservations />} />

        {/* Routes privées */}
        {user && (
          <Route element={<Layout user={user} onLogout={handleLogout} />}>
            <Route
              path="/client"
              element={
                <PrivateRoute user={user} allowedRole="client">
                  <DashboardClient user={user} />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <PrivateRoute user={user} allowedRole="admin">
                  <DashboardAdmin user={user} />
                </PrivateRoute>
              }
            />

            {/* Routes admin pour gestion voitures */}
            <Route
              path="/admin/voitures"
              element={
                <PrivateRoute user={user} allowedRole="admin">
                  <VoituresListePage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/voitures/ajouter"
              element={
                <PrivateRoute user={user} allowedRole="admin">
                  <AjouterVoiturePage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/voitures/modifier/:id"
              element={
                <PrivateRoute user={user} allowedRole="admin">
                  <ModifierVoiturePage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/voitures/details/:id"
              element={
                <PrivateRoute user={user} allowedRole="admin">
                  <VoitureDetailsPage />
                </PrivateRoute>
              }
            />

            <Route path="/profil" element={<Profil user={user} />} />
          </Route>
        )}

        {/* Redirection si aucune route trouvée */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
