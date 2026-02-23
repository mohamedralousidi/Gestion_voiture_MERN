import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';   // <-- import ajouté
import './Acceuil.css';

export default function Accueil() {
  const [voitures, setVoitures] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setIsConnected(!!user);

    fetch('http://localhost:5000/api/voitures/populaires')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setVoitures(data);
        } else {
          console.error('Les données récupérées ne sont pas un tableau');
        }
      })
      .catch(err => console.error('Erreur chargement voitures populaires', err));
  }, []);

  return (
    <div className="accueil">
      <section className="hero">
        <h1>Louez la voiture de vos rêves !</h1>
        <p>Découvrez notre large gamme de véhicules à prix compétitifs.</p>
        <Link to="/voitures" className="btn">Voir les voitures</Link>
      </section>

      <section className="popular-cars">
        <h2>Nos voitures populaires 🚗</h2>
        <div className="voitures-grid">
          {voitures.length > 0 ? (
            voitures.map((voiture) => (
              <div key={voiture._id} className="voiture-card">
                <img
                  src={`/images/${voiture.image}`}
                  className="voiture-image"
                  alt={`${voiture.marque} ${voiture.modele}`}
                />
                <div className="voiture-info">
                  <h2>{voiture.marque} {voiture.modele}</h2>
                  <p>Année : {voiture.annee}</p>
                  <p><strong>{voiture.prixParJour} € / jour</strong></p>
                  <Link
                    to={`/reservations/${voiture._id}`}
                    className="btn-reserver"
                    onClick={(e) => {
                      if (!isConnected) {
                        e.preventDefault();
                        Swal.fire({
                          icon: 'warning',
                          title: 'Attention',
                          text: 'Connectez-vous pour réserver votre voiture !',
                          confirmButtonText: 'OK'
                        });
                      }
                    }}
                  >
                    Réserver
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>Aucune voiture ne correspond à vos critères.</p>
          )}
        </div>
      </section>
    </div>
  );
}
