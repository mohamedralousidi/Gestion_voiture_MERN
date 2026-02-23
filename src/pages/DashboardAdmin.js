import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../composants/Sidebar';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function DashboardAdmin() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ nbVoitures: 0, nbReservations: 0, nbUtilisateurs: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const userStorage = localStorage.getItem('user');
    if (!userStorage) {
      navigate('/login');
    } else {
      const parsedUser = JSON.parse(userStorage);
      if (parsedUser.role !== 'admin') {
        navigate('/login');
      } else {
        setUser(parsedUser);
        fetchStats();
      }
    }
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/statistiques');
      setStats(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques :', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!user) return <div>Chargement...</div>;

  return (
    <div style={{ display: 'flex', marginLeft: '7px' }}>
      <Sidebar user={user} onLogout={handleLogout} />
      <div className="container mt-4">
        <h2>Bienvenue, {user.nom} !</h2>
        <p className="text-muted">Vous êtes connecté en tant qu’administrateur.</p>

        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card text-white bg-primary mb-3">
              <div className="card-body text-center">
                <h5 className="card-title">Total voitures</h5>
                <p className="card-text fs-4">{stats.nbVoitures}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-success mb-3">
              <div className="card-body text-center">
                <h5 className="card-title">Réservations</h5>
                <p className="card-text fs-4">{stats.nbReservations}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-warning mb-3">
              <div className="card-body text-center">
                <h5 className="card-title">Utilisateurs</h5>
                <p className="card-text fs-4">{stats.nbUtilisateurs}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
