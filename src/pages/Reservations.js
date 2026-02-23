import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "../composants/CheckoutForm";

// Clé publique Stripe
const stripePromise = loadStripe("pk_test_51QuC6gHUuyLuSaeR35dXcynvbz8AEWlCpagRN81XFVOi8bhhvJpasZvW1IUfskLzGSYKEPjO9FXNzxLr0KgzKAay00UVMKiBIO");

const Reservations = () => {
  const { voitureId } = useParams();
  const [voiture, setVoiture] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (!token) {
      alert("Utilisateur non trouvé. Veuillez vous connecter.");
      return;
    }

    const fetchVoiture = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/voitures/${voitureId}`);
        const data = await response.json();
        setVoiture(data);
      } catch (error) {
        console.error("Erreur lors de la récupération de la voiture:", error);
      }
    };

    fetchVoiture();
  }, [voitureId, token]);

  if (!voiture) return <p>Chargement...</p>;

  return (
    <div>
      {/* <h1>Réserver une voiture</h1> */}
      <Elements stripe={stripePromise}>
        <CheckoutForm voiture={voiture} token={token} />
      </Elements>
    </div>
  );
};

export default Reservations;
