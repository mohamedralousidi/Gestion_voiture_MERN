import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';

import authRoutes from './routes/auth.js';
import voituresRoutes from './routes/voitures.js';
import reservationRoutes from './routes/reservation.js';
import paymentRoutes from './routes/payment.js';
import agencesRoutes from './routes/agences.js';
import statsRoutes from './routes/stats.js';  // <-- Import de la route statistiques

// Charger les variables d'environnement
dotenv.config();

// Initialiser l'application Express
const app = express();

// Middleware pour la gestion des CORS
app.use(cors());

// Middleware pour analyser le corps des requêtes
app.use(express.json());  // Pour les requêtes JSON
app.use(express.urlencoded({ extended: true }));  // Pour les requêtes URL-encodées

// Route de base pour tester si le serveur répond
app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API de location de voitures 🚗');
});

// Routes
app.use('/api/auth', authRoutes);           // Authentification
app.use('/api/voitures', voituresRoutes);   // Voitures
app.use('/api/reservations', reservationRoutes); // Réservations
app.use('/api/payment', paymentRoutes);     // Paiement
app.use('/api/agences', agencesRoutes);     // Agences
app.use('/api/statistiques', statsRoutes);  // Statistiques

// Connexion à MongoDB et lancement du serveur
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Serveur en ligne sur http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error('❌ Erreur de connexion à MongoDB :', err.message);
});
