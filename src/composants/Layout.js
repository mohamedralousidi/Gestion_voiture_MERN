import { Link, Outlet } from 'react-router-dom';
import './Layout.css';
import Sidebar from './Sidebar';

export default function Layout({ onLogout, user }) {
  return (
    <div className="dashboard-container">
      <header className="topbar">
        <h1 className="topbar-title">Tableau de bord</h1>
    <div className="d-flex align-items-center">
  <span className="me-2">Bienvenue, {user.nom}</span>
  <Link to="/profil" className="topbar-profile d-flex align-items-center">
    <i className="fas fa-user-circle fs-4"></i>
  </Link>
</div>





      </header>

      <Sidebar onLogout={onLogout} user={user} />

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
