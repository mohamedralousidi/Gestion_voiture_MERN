import mongoose from 'mongoose';

const UtilisateurSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['admin', 'client'],
    default: 'client',
  },
  telephone: {
    type: String,
  },
  adresse: {
    type: String,
  },
}, { timestamps: true });

// Pas de pré-méthode pour hasher le mot de passe, c'est supprimé.

const Utilisateur = mongoose.model('Utilisateur', UtilisateurSchema);
export default Utilisateur;
