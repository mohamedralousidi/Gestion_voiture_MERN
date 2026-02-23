import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Utilisateur from '../models/Utilisateur.js';

const router = express.Router();

// Inscription
router.post('/register', async (req, res) => {
  const { nom, email, password, role, telephone, adresse } = req.body;

  if (!email || !password || !nom) {
    return res.status(400).json({ message: 'Veuillez remplir tous les champs requis.' });
  }

  try {
    const existingUser = await Utilisateur.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email déjà utilisé' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const nouvelUtilisateur = new Utilisateur({
      nom,
      email,
      password: hashedPassword,
      role: role || 'client',
      telephone,
      adresse,
    });

    await nouvelUtilisateur.save();

    const { password: _, __v, ...userSansMotDePasse } = nouvelUtilisateur.toObject();
    res.status(201).json({ message: 'Utilisateur créé avec succès', user: userSansMotDePasse });
  } catch (error) {
    console.error('Erreur serveur lors de l\'inscription :', error.message);
    res.status(500).json({ message: 'Erreur serveur lors de l\'inscription' });
  }
});


// Connexion
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const utilisateur = await Utilisateur.findOne({ email });
    if (!utilisateur) return res.status(400).json({ message: 'Email incorrect' });

    const isMatch = await bcrypt.compare(password, utilisateur.password);
    if (!isMatch) return res.status(401).json({ message: 'Mot de passe incorrect' });

    const secretKey = process.env.JWT_SECRET || 'default_secret_key'; // Valeur par défaut si JWT_SECRET est vide
    const token = jwt.sign({ id: utilisateur._id }, secretKey, { expiresIn: '30d' });

    res.status(200).json({ message: 'Connexion réussie', token, user: utilisateur });
  } catch (error) {
    console.error(error); // Pour afficher les erreurs dans la console serveur
    res.status(500).json({ message: 'Erreur serveur lors de la connexion' });
  }
});


export default router;
