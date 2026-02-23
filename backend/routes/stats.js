import express from 'express';
import Voiture from '../models/Voiture.js';
import Reservation from '../models/Location.js';
import Utilisateur from '../models/Utilisateur.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const nbVoitures = await Voiture.countDocuments();
    const nbReservations = await Reservation.countDocuments();
    const nbUtilisateurs = await Utilisateur.countDocuments();

    res.json({
      nbVoitures,
      nbReservations,
      nbUtilisateurs,
    });
  } catch (error) {
    console.error('Erreur statistiques:', error);
    res.status(500).json({ message: 'Erreur lors du chargement des statistiques' });
  }
});

export default router;
