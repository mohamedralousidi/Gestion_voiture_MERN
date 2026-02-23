import React, { useEffect, useState } from 'react';
import axios from 'axios';

function MesReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtreDate, setFiltreDate] = useState('');

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError("Vous devez être connecté pour voir vos réservations.");
        setLoading(false);
        return;
      }

      const res = await axios.get('http://localhost:5000/api/reservations', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setReservations(res.data.reservations || []);
    } catch (error) {
      console.error("Erreur : ", error);
      setError("Erreur lors du chargement des réservations.");
    } finally {
      setLoading(false);
    }
  };

  const annulerReservation = async (id) => {
    const confirmation = window.confirm("Êtes-vous sûr de vouloir annuler cette réservation ?");
    if (!confirmation) return;

    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/reservations/${id}/annuler`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setReservations((prev) =>
        prev.map((res) =>
          res._id === id ? { ...res, statut: 'annulée' } : res
        )
      );
    } catch (error) {
      console.error("Erreur lors de l'annulation :", error);
      alert("Erreur lors de l'annulation.");
    }
  };

  const telechargerPDF = async (id) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Vous devez être connecté.');
        return;
      }

      const response = await axios.get(`http://localhost:5000/api/reservations/${id}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob' // important pour récupérer un fichier binaire
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `reservation_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erreur lors du téléchargement du PDF', error);
      alert('Erreur lors du téléchargement du PDF');
    }
  };

  const filtrerParDate = (reservations) => {
    if (!filtreDate) return reservations;
    return reservations.filter((res) =>
      new Date(res.dateDebut).toISOString().startsWith(filtreDate)
    );
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger text-center">{error}</div>
      </div>
    );
  }

  const reservationsFiltrees = filtrerParDate(reservations);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Mes Réservations</h2>

      <div className="mb-4 text-center">
        <label className="form-label me-2">Filtrer par date de début :</label>
        <input
          type="date"
          className="form-control d-inline-block w-auto"
          value={filtreDate}
          onChange={(e) => setFiltreDate(e.target.value)}
        />
      </div>

      {reservationsFiltrees.length === 0 ? (
        <div className="alert alert-info text-center">Aucune réservation trouvée.</div>
      ) : (
        <div className="row">
          {reservationsFiltrees.map((res) => (
            <div key={res._id} className="col-md-6 col-lg-4 mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{res.voitureId?.marque} {res.voitureId?.modele}</h5>
                  <p className="card-text flex-grow-1">
                    <strong>Du :</strong> {new Date(res.dateDebut).toLocaleDateString()}<br />
                    <strong>Au :</strong> {new Date(res.dateFin).toLocaleDateString()}<br />
                    <strong>Montant :</strong> {res.montantTotal} €<br />
                    <strong>Statut :</strong>{' '}
                    <span className={`badge ${getBadgeClass(res.statut)}`}>
                      {res.statut}
                    </span>
                  </p>

                  {res.statut.toLowerCase() !== 'annulée' && (
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => annulerReservation(res._id)}
                    >
                      Annuler
                    </button>
                  )}

                  {res.statut.toLowerCase() === 'annulée' && (
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => telechargerPDF(res._id)}
                    >
                      Télécharger le PDF
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function getBadgeClass(statut) {
  switch (statut.toLowerCase()) {
    case 'confirmée':
      return 'bg-success';
    case 'en attente':
      return 'bg-warning text-dark';
    case 'annulée':
      return 'bg-danger';
    default:
      return 'bg-secondary';
  }
}

export default MesReservations;
