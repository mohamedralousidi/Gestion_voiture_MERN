import { useState, useEffect } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import './checkoutForm.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
const bootstrap = window.bootstrap;
const CheckoutForm = ({ voiture, token }) => {
  const stripe = useStripe();
  const elements = useElements();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [montantTotal, setMontantTotal] = useState(0);
  const [clientSecret, setClientSecret] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [kilometrageEstime, setKilometrageEstime] = useState(0);
  const [datesValides, setDatesValides] = useState(false);

  useEffect(() => {
    if (!dateDebut || !dateFin) {
      setErrorMessage("");
      setDatesValides(false);
      return;
    }
    const maintenant = new Date();
    const debut = new Date(dateDebut);
    const fin = new Date(dateFin);

    if (fin < maintenant) {
      setErrorMessage("La date de fin ne peut pas être dans le passé.");
      setDatesValides(false);
    } else if (fin <= debut) {
      setErrorMessage("La date de fin doit être après la date de début.");
      setDatesValides(false);
    } else {
      setErrorMessage("");
      setDatesValides(true);
    }
  }, [dateDebut, dateFin]);

  useEffect(() => {
    if (dateDebut && dateFin && datesValides) {
      const debut = new Date(dateDebut);
      const fin = new Date(dateFin);
      const jours = Math.ceil((fin - debut) / (1000 * 60 * 60 * 24));
      if (jours > 0) {
        setMontantTotal(jours * voiture.prixParJour);
        setKilometrageEstime(jours * 150);
      } else {
        setMontantTotal(0);
        setKilometrageEstime(0);
      }
    } else {
      setMontantTotal(0);
      setKilometrageEstime(0);
    }
  }, [dateDebut, dateFin, voiture.prixParJour, datesValides]);

  useEffect(() => {
    if (montantTotal > 0) {
      fetch("http://localhost:5000/api/payment/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: montantTotal * 100 }),
      })
        .then((res) => res.json())
        .then((data) => setClientSecret(data.clientSecret))
        .catch(() => setErrorMessage("Erreur lors de l'initialisation du paiement."));
    }
  }, [montantTotal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    const cardElement = elements.getElement(CardElement);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: { name, email },
      },
    });

    if (error) {
      setErrorMessage(error.message);
    } else if (paymentIntent.status === "succeeded") {
      try {
        const checkRes = await fetch("http://localhost:5000/api/reservations/check-availability", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ voitureId: voiture._id, dateDebut, dateFin }),
        });

        const checkData = await checkRes.json();
        if (checkRes.ok) {
          const reservationRes = await fetch("http://localhost:5000/api/reservations", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ voitureId: voiture._id, dateDebut, dateFin, montantTotal }),
          });

          const reservationData = await reservationRes.json();
          if (reservationRes.ok) {
            setSuccess(true);
            alert("✅ Réservation et paiement effectués avec succès !");
            setName(""); setEmail(""); setDateDebut(""); setDateFin("");
            const modal = bootstrap.Modal.getInstance(document.getElementById("paymentModal"));
            if (modal) modal.hide();
          } else {
            setErrorMessage(reservationData.message || "Erreur lors de la réservation.");
          }
        } else {
          setErrorMessage(checkData.message || "Voiture non disponible.");
        }
      } catch (err) {
        setErrorMessage("Erreur de connexion au serveur.");
      }
    }
  };

  return (
    <div className="container mt-4">
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
      {success && <div className="alert alert-success">🎉 Réservation confirmée !</div>}
      <div className="container mt-4 p-3 bg-white rounded shadow-sm">
  <div className="row align-items-start">
    {/* Colonne texte + titre aligné avec image */}
    <div className="col-md-6 pe-md-5">
      <div className="infos-header mb-4 d-flex align-items-center">
        <div className="line me-2"></div>
        <h5 className="mb-0  text-primary">Infos voiture</h5>
        <div className="line ms-2 d-none d-md-block"></div>
      </div>

      <div className="vehicle-details">
        <p><strong>{voiture.marque} {voiture.modele}</strong></p>
        <p>Catégorie : {voiture.categorie}</p>
        <p>Carburant : {voiture.carburant}</p>
        <p>Lieu de récupération : {voiture.agenceId?.nom || 'Agence non disponible'}</p>
        <p>Prix par jour : <strong>{voiture.prixParJour} €</strong></p>
      </div>
    </div>

    {/* Colonne image alignée en haut */}
    <div className="col-md-6 d-flex justify-content-end align-items-start">
      <div className="vehicle-image-wrapper">
        <img
          src={`/images/${voiture.image}`}
          alt={`${voiture.marque} ${voiture.modele}`}
          className="img-fluid rounded shadow-sm vehicle-img"
        />
      </div>
    </div>
  </div>
</div>



      <div className="date-range">
  <div className="input-group">
    <label>Date de début :</label>
    <input
      type="datetime-local"
      value={dateDebut}
      onChange={(e) => setDateDebut(e.target.value)}
      className="form-control"
    />
  </div>

  <div className="input-group">
    <label>Date de fin :</label>
    <input
      type="datetime-local"
      value={dateFin}
      onChange={(e) => setDateFin(e.target.value)}
      className="form-control"
    />
  </div>
</div>


      <p><strong>Kilométrage estimé :</strong> {kilometrageEstime} km</p>

      <button
        className="btn btn-primary text-white"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#paymentModal"
        disabled={!dateDebut || !dateFin || montantTotal === 0 || !datesValides}
      >
        Réserver maintenant
      </button>

      {/* ✅ MODALE DE PAIEMENT UNIQUE */}
      <div className="modal fade" id="paymentModal" tabIndex="-1" aria-labelledby="paymentModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content p-4">
            <div className="modal-header">
              <h5 className="modal-title" id="paymentModalLabel">Paiement sécurisé</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3 input-group">
                  <label>Nom complet :</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3 input-group">
                  <label>Email :</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Carte bancaire :</label>
                  <div className="card-element-wrapper">
                    <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
                  </div>
                </div>

                <p><strong>Total à payer :</strong> {montantTotal} €</p>

                <div className="d-flex justify-content-end">
                  <button type="submit" className="btn btn-success" disabled={!stripe || montantTotal === 0}>
                    Payer maintenant
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
