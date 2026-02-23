import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';
import {
  FaChartBar,
  FaCarSide,
  FaPlusCircle,
  FaListUl,
  FaCalendarAlt,
  FaUsers,
  FaSignOutAlt,
  FaAngleRight,
  FaAngleDown
} from 'react-icons/fa';

export default function Sidebar({ onLogout, user }) {
  const [openVoiture, setOpenVoiture] = useState(false);
  const [openReservation, setOpenReservation] = useState(false);
  const [openUser, setOpenUser] = useState(false);

  return (
    <div className="sidebar">
      <ul className="sidebar-links">
        {user.role === 'admin' && (
          <li>
            <Link to="/admin" className="toggle-link">
              <FaChartBar className="icon" />
              <span>Tableau de bord</span>
            </Link>
          </li>
        )}

        {/* Gestion de voitures */}
        {user.role === 'admin' && (
          <>
            <li className="toggle-link" onClick={() => setOpenVoiture(!openVoiture)}>
              <FaCarSide className="icon" />
              <span>Gestion de voitures</span>
              {openVoiture ? <FaAngleDown className="arrow-icon" /> : <FaAngleRight className="arrow-icon" />}
            </li>
            {openVoiture && (
              <>
                <li>
                  <Link to="/admin/voitures/ajouter" className="sidebar-sublink">
                    <FaPlusCircle className="icon" /> Ajouter une voiture
                  </Link>
                </li>
                <li>
                  <Link to="/admin/voitures" className="sidebar-sublink">
                    <FaListUl className="icon" /> Liste des voitures
                  </Link>
                </li>
              </>
            )}
          </>
        )}

        {/* Gestion des réservations */}
        {user.role === 'admin' && (
          <>
            <li className="toggle-link" onClick={() => setOpenReservation(!openReservation)}>
              <FaCalendarAlt className="icon" />
              <span>Gestion de réservations</span>
              {openReservation ? <FaAngleDown className="arrow-icon" /> : <FaAngleRight className="arrow-icon" />}
            </li>
            {openReservation && (
              <>
                <li>
                  <Link to="/admin/reservations/ajouter" className="sidebar-sublink">
                    <FaPlusCircle className="icon" /> Nouvelle réservation
                  </Link>
                </li>
                <li>
                  <Link to="/admin/reservations" className="sidebar-sublink">
                    <FaListUl className="icon" /> Liste des réservations
                  </Link>
                </li>
              </>
            )}
          </>
        )}

        {/* Gestion des utilisateurs */}
        {user.role === 'admin' && (
          <>
            <li className="toggle-link" onClick={() => setOpenUser(!openUser)}>
              <FaUsers className="icon" />
              <span>Gestion des utilisateurs</span>
              {openUser ? <FaAngleDown className="arrow-icon" /> : <FaAngleRight className="arrow-icon" />}
            </li>
            {openUser && (
              <>
                <li>
                  <Link to="/admin/utilisateurs/ajouter" className="sidebar-sublink">
                    <FaPlusCircle className="icon" /> Ajouter un utilisateur
                  </Link>
                </li>
                <li>
                  <Link to="/admin/utilisateurs" className="sidebar-sublink">
                    <FaListUl className="icon" /> Liste des utilisateurs
                  </Link>
                </li>
              </>
            )}
          </>
        )}
      </ul>

      <button className="logout-button" onClick={onLogout}>
        <FaSignOutAlt /> <span>Déconnexion</span>
      </button>
    </div>
  );
}
