import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../style/auth.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [motdepasse, setMotDePasse] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password: motdepasse, // Important : le backend attend 'password'
      });

      const { user, token, message } = res.data;

      if (token && user) {
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);

        onLogin(user);

        if (user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setError(message || 'Erreur de connexion');
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Erreur de connexion. Veuillez réessayer.');
      }
    }
  };

  return (
    <div className="auth-login-container">
      <form onSubmit={handleLogin} className="auth-form">
        <h2 className="auth-admin-title">Connexion</h2>

        <input
          type="email"
          placeholder="Adresse email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="auth-input"
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={motdepasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
          className="auth-input"
        />

        <button type="submit" className="auth-submit">Se connecter</button>

        {error && <p className="auth-error">{error}</p>}

        <div className="auth-links">
          <Link to="/register">S'inscrire</Link>
          <Link to="/forgot-password">Mot de passe oublié ?</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
