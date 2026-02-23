import express from 'express';
import Voiture from '../models/Voiture.js';
import Location from '../models/Location.js';

const router = express.Router();

// Route pour récupérer les voitures populaires
router.get('/populaires', async (req, res) => {
  try {
    const voituresPopulaires = await Voiture.find({ populaire: true });
    res.json(voituresPopulaires);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la récupération des voitures populaires' });
  }
});

// Toutes les voitures avec filtres
router.get('/', async (req, res) => {
  try {
    const { marque, minPrice, maxPrice, sort } = req.query;
    const filtre = {};
    const tri = {};

    if (marque) {
      filtre.marque = { $regex: new RegExp(marque, 'i') };
    }

    if (minPrice || maxPrice) {
      filtre.prixParJour = {};
      if (minPrice) filtre.prixParJour.$gte = parseFloat(minPrice);
      if (maxPrice) filtre.prixParJour.$lte = parseFloat(maxPrice);
    }

    if (sort === 'asc') tri.prixParJour = 1;
    if (sort === 'desc') tri.prixParJour = -1;

    const voitures = await Voiture.find(filtre).sort(tri);
    res.json(voitures);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la récupération des voitures' });
  }
});

// Marques distinctes
router.get('/utils/marques', async (req, res) => {
  try {
    const marques = await Voiture.distinct('marque');
    res.json(marques);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des marques' });
  }
});

// Min / Max prix
router.get('/utils/prices', async (req, res) => {
  try {
    const [minVoiture] = await Voiture.find().sort({ prixParJour: 1 }).limit(1);
    const [maxVoiture] = await Voiture.find().sort({ prixParJour: -1 }).limit(1);
    res.json({
      minPrice: minVoiture?.prixParJour || 0,
      maxPrice: maxVoiture?.prixParJour || 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des prix' });
  }
});

// ✅ Catégories distinctes
router.get('/utils/categories', async (req, res) => {
  try {
    const categories = await Voiture.distinct('categorie');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des catégories' });
  }
});

// ✅ Carburants distincts
router.get('/utils/carburants', async (req, res) => {
  try {
    const carburants = await Voiture.distinct('carburant');
    res.json(carburants);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des carburants' });
  }
});

// Une voiture par ID avec agence peuplée
router.get('/:id', async (req, res) => {
  try {
    const voiture = await Voiture.findById(req.params.id).populate('agenceId');  // <- populate agenceId

    if (!voiture) return res.status(404).json({ message: 'Voiture non trouvée' });

    const reservationActive = await Location.findOne({
      voitureId: voiture._id,
      statut: { $in: ['en cours', 'confirmée'] },
    }).select('_id').lean();

    const estReservee = !!reservationActive;

    res.json({ ...voiture.toObject(), estReservee });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});


// Ajouter une voiture
router.post('/', async (req, res) => {
  try {
    const voiture = new Voiture(req.body);
    const saved = await voiture.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: 'Erreur lors de l\'ajout de la voiture', error });
  }
});

// Modifier une voiture
router.put('/:id', async (req, res) => {
  try {
    const updated = await Voiture.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Voiture non trouvée' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Erreur lors de la modification', error });
  }
});

// Supprimer une voiture
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Voiture.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Voiture non trouvée' });
    res.json({ message: 'Voiture supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression', error });
  }
});

export default router;
