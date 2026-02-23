import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Route pour créer un PaymentIntent
router.post('/create-payment-intent', async (req, res) => {
  const { amount } = req.body;  // Montant en cents

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'eur',  // La devise que tu utilises
      automatic_payment_methods: { enabled: true },  // Pour activer les paiements automatiques
    });
    
    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Erreur lors de la création du paymentIntent', err);
    res.status(500).send({ error: err.message });
  }
});

export default router;
