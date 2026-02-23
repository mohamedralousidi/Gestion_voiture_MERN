import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  if (user?.role === 'admin') return null; // Empêche le rendu de la navbar pour l'admin

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">Location <span>Voiture</span></div>
        <ul className="navbar-links">
          <li><Link to="/" className="navbar-link">Accueil</Link></li>
          <li><Link to="/voitures" className="navbar-link">Voitures</Link></li>
          <li><Link to="/mes-reservations" className="navbar-link">Réservations</Link></li>


          {!user ? (
            <li><Link to="/login" className="navbar-link">Se connecter</Link></li>
          ) : (
            <>
              <li className="navbar-link">Bienvenue, {user.nom}</li>
              <li>
                <button onClick={onLogout} className="navbar-link">Déconnexion</button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
