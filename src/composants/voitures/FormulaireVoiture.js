import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  ajouterVoiture,
  modifierVoiture,
  fetchVoitureById,
  clearVoiture,
} from '../../redux/voituresSlice';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const FormulaireVoiture = ({ mode, voitureId }) => {
  const dispatch = useDispatch();
  const voiture = useSelector(state => state.voitures.voiture);

  const [formData, setFormData] = useState({
    marque: '',
    modele: '',
    annee: '',
    prixParJour: '',
    image: '',
    carburant: '',
    categorie: '',
    agenceId: '',
    populaire: false, // ajout du booléen
  });

  const [agences, setAgences] = useState([]);
  const [carburants, setCarburants] = useState([]);
  const [categories, setCategories] = useState([]);

  // Charger les listes dynamiques
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [agencesRes, carburantsRes, categoriesRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/agences`),
          axios.get(`${API_BASE_URL}/voitures/utils/carburants`),
          axios.get(`${API_BASE_URL}/voitures/utils/categories`),
        ]);

        setAgences(agencesRes.data);
        setCarburants(carburantsRes.data);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error("Erreur lors du chargement des listes dynamiques", error);
      }
    };

    fetchData();
  }, []);

  // Charger la voiture à modifier si nécessaire
  useEffect(() => {
    if (mode === 'modifier' && voitureId) {
      dispatch(fetchVoitureById(voitureId));
    } else {
      dispatch(clearVoiture());
      setFormData({
        marque: '',
        modele: '',
        annee: '',
        prixParJour: '',
        image: '',
        carburant: '',
        categorie: '',
        agenceId: '',
        populaire: false,
      });
    }
  }, [dispatch, mode, voitureId]);

  // Pré-remplir les champs en mode modification
  useEffect(() => {
    if (voiture && mode === 'modifier') {
      setFormData({
        marque: voiture.marque || '',
        modele: voiture.modele || '',
        annee: voiture.annee || '',
        prixParJour: voiture.prixParJour || '',
        image: voiture.image || '',
        carburant: voiture.carburant || '',
        categorie: voiture.categorie || '',
        agenceId: voiture.agenceId || '',
        populaire: voiture.populaire || false,
      });
    }
  }, [voiture, mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      marque: '',
      modele: '',
      annee: '',
      prixParJour: '',
      image: '',
      carburant: '',
      categorie: '',
      agenceId: '',
      populaire: false,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'ajouter') {
      dispatch(ajouterVoiture(formData))
        .then(() => {
          alert('Voiture ajoutée avec succès');
          resetForm();
        })
        .catch(() => alert('Erreur lors de l’ajout'));
    } else if (mode === 'modifier' && voitureId) {
      dispatch(modifierVoiture({ id: voitureId, voiture: formData }))
        .then(() => alert('Voiture modifiée avec succès'))
        .catch(() => alert('Erreur lors de la modification'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="container" style={{ marginLeft: '25px' }}>
      {/* Marque */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Marque</label>
        <div className="col-sm-5">
          <input
            type="text"
            name="marque"
            className="form-control"
            value={formData.marque}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* Modèle */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Modèle</label>
        <div className="col-sm-5">
          <input
            type="text"
            name="modele"
            className="form-control"
            value={formData.modele}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* Année */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Année</label>
        <div className="col-sm-5">
          <input
            type="number"
            name="annee"
            className="form-control"
            value={formData.annee}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* Prix par jour */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Prix/jour (€)</label>
        <div className="col-sm-5">
          <input
            type="number"
            name="prixParJour"
            className="form-control"
            value={formData.prixParJour}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* Image */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Image (URL)</label>
        <div className="col-sm-5">
          <input
            type="text"
            name="image"
            className="form-control"
            value={formData.image}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Carburant */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Carburant</label>
        <div className="col-sm-5">
          <select
            name="carburant"
            className="form-select"
            value={formData.carburant}
            onChange={handleChange}
            required
          >
            <option value="">-- Choisir --</option>
            {carburants.map((c, idx) => (
              <option key={idx} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Catégorie */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Catégorie</label>
        <div className="col-sm-5">
          <select
            name="categorie"
            className="form-select"
            value={formData.categorie}
            onChange={handleChange}
            required
          >
            <option value="">-- Choisir --</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Agence */}
      <div className="row mb-4">
        <label className="col-sm-2 col-form-label">Agence</label>
        <div className="col-sm-5">
          <select
            name="agenceId"
            className="form-select"
            value={formData.agenceId}
            onChange={handleChange}
            required
          >
            <option value="">-- Sélectionner une agence --</option>
            {agences.map(agence => (
              <option key={agence._id} value={agence._id}>{agence.nom}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Populaire */}
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Populaire</label>
        <div className="col-sm-5 d-flex align-items-center">
          <input
            type="checkbox"
            name="populaire"
            checked={formData.populaire}
            onChange={e =>
              setFormData(prev => ({ ...prev, populaire: e.target.checked }))
            }
            className="form-check-input"
            id="populaireCheck"
          />
          <label htmlFor="populaireCheck" className="ms-2">Oui</label>
        </div>
      </div>

      {/* Bouton de validation */}
      <div className="row">
        <div className="offset-sm-2 col-sm-5">
          <button type="submit" className="btn btn-primary">
            {mode === 'ajouter' ? 'Ajouter' : 'Modifier'} la voiture
          </button>
        </div>
      </div>
    </form>
  );
};

export default FormulaireVoiture;
