import React, { useState } from 'react';
import '../style/auth.css';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    password: '',
    telephone: '',
    adresse: '',
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const { nom, email, password, telephone, adresse } = formData;
      await axios.post('http://localhost:5000/api/auth/register', {
        nom,
        email,
        password,
        telephone,
        adresse,
        role: 'client',  // Par défaut, l'utilisateur sera un 'client'
      });
      navigate('/login');
    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'inscription. Vérifiez les champs ou l'email.");
    }
  };

  return (
    <div className="auth-register-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2 className="auth-admin-title">Créer un compte</h2>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={formData.nom}
          onChange={handleChange}
          required
          className="auth-input"
        />

        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          value={formData.email}
          onChange={handleChange}
          required
          className="auth-input"
        />

        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={formData.password}
          onChange={handleChange}
          required
          className="auth-input"
        />

        <input
          type="text"
          name="telephone"
          placeholder="Téléphone"
          value={formData.telephone}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          type="text"
          name="adresse"
          placeholder="Adresse"
          value={formData.adresse}
          onChange={handleChange}
          className="auth-input"
        />

        <button type="submit" className="auth-submit">S'inscrire</button>

        {error && <p className="auth-error">{error}</p>}

        <div className="auth-links">
          <Link to="/login">Se connecter</Link>
          <Link to="/motdepasseoublie">Mot de passe oublié ?</Link>
        </div>
      </form>
    </div>
  );
}
