// models/Location.js

import mongoose from 'mongoose';

const LocationSchema = new mongoose.Schema({
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',  // Référence au modèle Utilisateur
    required: true,
  },
  voitureId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Voiture',  // Référence au modèle Voiture
    required: true,
  },
  dateDebut: {
    type: Date,
    required: true,
  },
  dateFin: {
    type: Date,
    required: true,
  },
  montantTotal: {
    type: Number,
    required: true,
  },
  statut: {
    type: String,
    enum: ['en cours', 'confirmée', 'annulée'],
    default: 'en cours',
  },
}, { timestamps: true });

const Location = mongoose.model('Location', LocationSchema);
export default Location;
