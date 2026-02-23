import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVoitureById, clearVoiture } from '../../redux/voituresSlice';
import { useParams, useNavigate } from 'react-router-dom';
import './VoitureDetails.css';

const VoitureDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const voiture = useSelector(state => state.voitures.voiture);
  const status = useSelector(state => state.voitures.status);
  const error = useSelector(state => state.voitures.error);

  useEffect(() => {
    dispatch(fetchVoitureById(id));

    return () => {
      dispatch(clearVoiture());
    };
  }, [dispatch, id]);

  if (status === 'loading') {
    return <p>Chargement des détails de la voiture...</p>;
  }

  if (error) {
    return <p>Erreur : {error}</p>;
  }

  if (!voiture) {
    return <p>Aucune voiture trouvée.</p>;
  }

  return (
    <>
      <h2 className="sidi">Détails de la voiture</h2>
      <div className="voiture-details-container">
        <div className="voiture-details-text">
          <h2>{voiture.marque} {voiture.modele}</h2>
          <p><strong>Année :</strong> {voiture.annee}</p>
          <p><strong>Prix par jour :</strong> {voiture.prixParJour} €</p>
          <p>
            <strong>Statut réservation :</strong>{' '}
            {voiture.estReservee ? (
              <span style={{ color: 'red' }}>Voiture réservée</span>
            ) : (
              <span style={{ color: 'green' }}>Voiture non réservée</span>
            )}
          </p>
          <button
            onClick={() => navigate('/admin/voitures')}
            className="btn-retour"
            style={{
              marginTop: '40px',
              padding: '10px 20px',
              cursor: 'pointer',
              backgroundColor: '#708090',
              color: 'white',
              border: 'none',
              borderRadius: '4px'
            }}
          >
            Retour à la liste
          </button>
        </div>
        {voiture.image && (
          <img
            src={`/images/${voiture.image}`}
            alt={`${voiture.marque} ${voiture.modele}`}
            className="voiture-details-image"
          />
        )}
      </div>
    </>
  );
};

export default VoitureDetails;
