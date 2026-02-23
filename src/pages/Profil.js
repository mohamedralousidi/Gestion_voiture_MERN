import React from 'react';
import './Profil.css'; // tu peux styliser cette page si tu veux

export default function Profil({ user }) {
  return (
    <div className="profil-container">
      <h2>👤 Mon Profil</h2>

      <div className="profil-card">
        <p><strong>Nom d'utilisateur :</strong> {user.nom || 'N/A'}</p>
        <p><strong>Email :</strong> {user.email || 'N/A'}</p>
        <p><strong>Rôle :</strong> {user.role}</p>
        <p><strong>Téléphone :</strong> {user.telephone || 'Non renseigné'}</p>
        <p><strong>Adresse :</strong> {user.adresse || 'Non renseignée'}</p>
      </div>
    </div>
  );
}
