// models/Agence.js
import mongoose from 'mongoose';

const AgenceSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
  },
  adresse: {
    type: String,
    required: true,
  },
  ville: {
    type: String,
    required: true,
  },
  telephone: {
    type: String,
  },
}, { timestamps: true });

const Agence = mongoose.model('Agence', AgenceSchema);
export default Agence;
