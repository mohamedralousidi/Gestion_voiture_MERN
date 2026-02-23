// models/Paiement.js

import mongoose from 'mongoose';

const PaiementSchema = new mongoose.Schema({
  locationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',  // Référence au modèle Location
    required: true,
  },
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',  // Référence au modèle Utilisateur
    required: true,
  },
  montant: {
    type: Number,
    required: true,
  },
  datePaiement: {
    type: Date,
    required: true,
  },
  methodePaiement: {
    type: String,
    enum: ['carte bancaire', 'PayPal', 'virement'],
    required: true,
  },
  statut: {
    type: String,
    enum: ['payé', 'en attente', 'annulé'],
    default: 'payé',
  },
}, { timestamps: true });

const Paiement = mongoose.model('Paiement', PaiementSchema);
export default Paiement;
