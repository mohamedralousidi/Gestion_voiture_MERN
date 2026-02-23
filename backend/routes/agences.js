// routes/agences.js
import express from 'express';
import Agence from '../models/Agence.js'; // Assure-toi que le modèle est bien là

const router = express.Router();

// GET /api/agences - récupérer toutes les agences
router.get('/', async (req, res) => {
  try {
    const agences = await Agence.find().lean();
    res.json(agences);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la récupération des agences' });
  }
});

export default router;
