import React, { useState } from 'react';
import '../style/auth.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function MotDePasseOublie() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:5000/api/forgot-password', { email });
      setMessage('Instructions envoyées à votre adresse email.');
      setEmail('');
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de l'envoi des instructions.");
    }
  };

  return (
    <div className="auth-forgot-password-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2 className="auth-admin-title">Mot de passe oublié</h2>
        <input
          type="email"
          placeholder="Entrez votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="auth-input"
        />
        {message && <p className="auth-message">{message}</p>}
        <button type="submit" className="auth-button">Envoyer les instructions</button>
      </form>
    </div>
  );
}
