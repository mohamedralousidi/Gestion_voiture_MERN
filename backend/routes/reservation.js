import express from 'express';
import jwt from 'jsonwebtoken';
import Location from '../models/Location.js';
import Paiement from '../models/Paiement.js';
import Voiture from '../models/Voiture.js';
import pdfkit from 'pdfkit';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// Vérification de la disponibilité AVANT paiement
router.post("/check-availability", async (req, res) => {
  const { voitureId, dateDebut, dateFin } = req.body;

  try {
    const dateDebutParsed = new Date(dateDebut);
    const dateFinParsed = new Date(dateFin);

    const reservations = await Location.find({
      voitureId,
      $or: [
        {
          dateDebut: { $lt: dateFinParsed },
          dateFin: { $gt: dateDebutParsed },
        },
      ],
    });

    if (reservations.length > 0) {
      return res.status(400).json({ message: "La voiture n'est pas disponible pendant cette période." });
    }

    return res.status(200).json({ message: 'La voiture est disponible.' });
  } catch (error) {
    console.error('Erreur lors de la vérification de la disponibilité', error);
    return res.status(500).json({
      message: 'Erreur lors de la vérification de la disponibilité',
      error: error.message,
    });
  }
});

// Créer une réservation après paiement
router.post('/', async (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'Token manquant ou invalide' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateurId = decoded.id;

    const { voitureId, dateDebut, dateFin, montantTotal, paiementId } = req.body;

    const dateActuelle = new Date();
    const dateDebutParsed = new Date(dateDebut);
    const dateFinParsed = new Date(dateFin);

    if (dateFinParsed < dateActuelle) {
      return res.status(400).json({ message: 'La date de fin ne peut pas être dans le passé' });
    }

    if (dateFinParsed <= dateDebutParsed) {
      return res.status(400).json({ message: 'La date de fin doit être après la date de début' });
    }

    const voiture = await Voiture.findById(voitureId);
    if (!voiture) {
      return res.status(400).json({ message: 'Voiture non trouvée' });
    }

    const reservation = new Location({
      utilisateurId,
      voitureId,
      dateDebut: dateDebutParsed,
      dateFin: dateFinParsed,
      montantTotal,
      statut: 'confirmée',
    });

    const savedReservation = await reservation.save();

    const paiement = new Paiement({
      locationId: savedReservation._id,
      utilisateurId,
      montant: montantTotal,
      methodePaiement: 'carte bancaire',
      statut: 'payé',
      datePaiement: new Date(),
    });

    await paiement.save();

    return res.status(201).json({
      reservation: savedReservation,
      paiement,
    });
  } catch (error) {
    console.error('Erreur lors de la création de la réservation', error);
    return res.status(500).json({
      message: 'Erreur lors de la création de la réservation',
      error: error.message,
    });
  }
});

// Récupérer les réservations de l'utilisateur connecté
router.get('/', async (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'Token manquant ou invalide' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateurId = decoded.id;

    const reservations = await Location.find({ utilisateurId })
      .populate('voitureId')
      .sort({ createdAt: -1 });

    return res.status(200).json({ reservations });
  } catch (error) {
    console.error('Erreur lors de la récupération des réservations', error);
    return res.status(500).json({
      message: 'Erreur lors de la récupération des réservations',
      error: error.message,
    });
  }
});

// Annuler une réservation
router.put('/:id/annuler', async (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'Token manquant ou invalide' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateurId = decoded.id;

    const location = await Location.findOne({ _id: req.params.id, utilisateurId }).populate('voitureId');
    if (!location) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }

    location.statut = 'annulée';
    await location.save();

    // Génération du PDF
    const doc = new pdfkit();
    const pdfDir = path.join(process.cwd(), 'pdfs');
    if (!fs.existsSync(pdfDir)) {
      fs.mkdirSync(pdfDir, { recursive: true });
    }
    const pdfPath = path.join(pdfDir, `confirmation_annulation_${location._id}.pdf`);
    const writeStream = fs.createWriteStream(pdfPath);
    doc.pipe(writeStream);

    doc.fontSize(18).text('Confirmation d\'annulation de réservation', { align: 'center' });
    doc.moveDown();
    doc.fontSize(14).text(`ID de la réservation : ${location._id}`);
    doc.text(`Voiture : ${location.voitureId.marque} ${location.voitureId.modele}`);
    doc.text(`Du ${new Date(location.dateDebut).toLocaleDateString()} au ${new Date(location.dateFin).toLocaleDateString()}`);
    doc.text(`Montant payé : ${location.montantTotal} €`);
    doc.text(`Statut : ${location.statut}`);
    doc.text(`Date d'annulation : ${new Date().toLocaleString()}`);
    doc.end();

    writeStream.on('finish', () => {
      return res.status(200).json({
        message: 'Réservation annulée avec succès.',
        pdfUrl: `/api/reservations/${location._id}/pdf`
      });
    });

  } catch (error) {
    console.error('Erreur lors de l\'annulation', error);
    return res.status(500).json({
      message: 'Erreur lors de l\'annulation de la réservation',
      error: error.message,
    });
  }
});

// Télécharger le PDF de confirmation
router.get('/:id/pdf', async (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'Token manquant ou invalide' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateurId = decoded.id;

    const location = await Location.findOne({ _id: req.params.id, utilisateurId });
    if (!location) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }

    const pdfPath = path.join(process.cwd(), 'pdfs', `confirmation_annulation_${location._id}.pdf`);
    if (!fs.existsSync(pdfPath)) {
      return res.status(404).json({ message: 'Fichier PDF introuvable' });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="confirmation_annulation.pdf"');
    fs.createReadStream(pdfPath).pipe(res);
  } catch (error) {
    console.error('Erreur lors de l\'envoi du PDF', error);
    return res.status(500).json({
      message: 'Erreur lors de l\'envoi du PDF',
      error: error.message,
    });
  }
});
export default router;
