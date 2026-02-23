// models/Voiture.js
import mongoose from 'mongoose';

const VoitureSchema = new mongoose.Schema({
  marque: {
    type: String,
    required: true,
  },
  modele: {
    type: String,
    required: true,
  },
  annee: {
    type: Number,
    required: true,
  },
  prixParJour: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
  },
  populaire: {
    type: Boolean,
    default: false,
  },

  // Nouveau champ : Catégorie (ex : SUV, Citadine…)
  categorie: {
    type: String,
    required: true,
  },

  // Nouveau champ : Carburant
  carburant: {
    type: String,
    enum: ['essence', 'diesel', 'électrique', 'hybride'],
    required: true,
  },

  // Lien avec l’agence (lieu de récupération)
  agenceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agence',
    required: true,
  }

}, { timestamps: true });

const Voiture = mongoose.model('Voiture', VoitureSchema);
export default Voiture;
