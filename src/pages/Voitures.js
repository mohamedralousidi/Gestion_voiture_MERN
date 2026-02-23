import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';  // Ajouter cette ligne
export default function Voitures() {
  const [voitures, setVoitures] = useState([]);
  const [filteredVoitures, setFilteredVoitures] = useState([]);
  const [marqueFilter, setMarqueFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [marques, setMarques] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [priceRange, setPriceRange] = useState({ minPrice: 0, maxPrice: 0 });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Vérifie si l'utilisateur est connecté
    const user = JSON.parse(localStorage.getItem('user'));
    setIsConnected(!!user);

    // Récupérer les voitures depuis l'API
    fetch('http://localhost:5000/api/voitures')
      .then(res => res.json())
      .then(data => {
        console.log('Voitures récupérées:', data);
        setVoitures(data);
        setFilteredVoitures(data);
      })
      .catch(err => console.error('Erreur chargement voitures', err));

    // Récupérer les marques distinctes depuis l'API
    fetch('http://localhost:5000/api/voitures/utils/marques')
      .then(res => res.json())
      .then(data => {
        console.log('Marques récupérées:', data);
        if (Array.isArray(data)) {
          setMarques(data);
        } else {
          console.error('Les marques ne sont pas sous forme de tableau');
        }
      })
      .catch(err => console.error('Erreur chargement des marques', err));

    // Récupérer la plage de prix min et max depuis l'API
    fetch('http://localhost:5000/api/voitures/utils/prices')
      .then(res => res.json())
      .then(data => {
        console.log('Plage de prix récupérée:', data);
        setPriceRange(data);
        setMinPrice(data.minPrice);
        setMaxPrice(data.maxPrice);
      })
      .catch(err => console.error('Erreur chargement plage de prix', err));
  }, []);

  useEffect(() => {
    let filtered = voitures;

    // Filtre par marque
    if (marqueFilter) {
      filtered = filtered.filter(voiture =>
        voiture.marque.toLowerCase().includes(marqueFilter.toLowerCase())
      );
    }

    // Filtre par prix
    if (minPrice) {
      filtered = filtered.filter(voiture => voiture.prixParJour >= parseFloat(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(voiture => voiture.prixParJour <= parseFloat(maxPrice));
    }

    // Tri par prix
    if (sortOrder === 'asc') {
      filtered = filtered.sort((a, b) => a.prixParJour - b.prixParJour);
    } else if (sortOrder === 'desc') {
      filtered = filtered.sort((a, b) => b.prixParJour - a.prixParJour);
    }

    console.log('Voitures filtrées:', filtered);
    setFilteredVoitures(filtered);
  }, [marqueFilter, sortOrder, minPrice, maxPrice, voitures]);

  return (
    <div className="voitures-page">
      <h1>Nos Voitures Disponibles 🚗</h1>

      {/* Filtres */}
      <div className="filters">
        <select
          value={marqueFilter}
          onChange={(e) => setMarqueFilter(e.target.value)}
          className="filter-input"
        >
          <option value="">Sélectionner une marque</option>
          {marques.map((marque, index) => (
            <option key={index} value={marque}>
              {marque}
            </option>
          ))}
        </select>

        <div className="price-filter">
          Prix minimum :
          <input
            type="number"
            placeholder={`Prix minimum (${priceRange.minPrice} €)`}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="filter-input"
            min={priceRange.minPrice}
            max={priceRange.maxPrice}
          />
          Prix maximum :
          <input
            type="number"
            placeholder={`Prix maximum (${priceRange.maxPrice} €)`}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="filter-input"
            min={priceRange.minPrice}
            max={priceRange.maxPrice}
          />
        </div>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="sort-select"
        >
          <option value="asc">Prix Croissant</option>
          <option value="desc">Prix Décroissant</option>
        </select>
      </div>

      {/* Liste des voitures */}
      <div className="voitures-grid">
        {filteredVoitures.length > 0 ? (
          filteredVoitures.map((voiture) => (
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
                <Link to={`/reservations/${voiture._id}`}
                  className="btn-reserver"
                  onClick={(e) => {
                    if (!isConnected) {
                      e.preventDefault(); // Empêche la navigation
                      alert("Connectez-vous pour réserver votre voiture !");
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
    </div>
  );
}
