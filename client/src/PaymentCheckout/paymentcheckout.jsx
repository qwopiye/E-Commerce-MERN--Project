import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import API from "./paymentApi";

const stripePromise = loadStripe("pk_test_xxxxx");

const Checkout = () => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    const cartItems = [
      {
        name: "Smart Watch",
        price: 120,
        quantity: 1,
      },
    ];

    try {
      const { data } = await API.post("/payment/checkout", {
        items: cartItems,
      });

      const stripe = await stripePromise;

      await stripe.redirectToCheckout({
        sessionId: data.id, // ✅ FIXED
      });

    } catch (error) {
      console.error(error);
      alert("Payment failed");
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Checkout Page</h2>

      <button onClick={handlePayment}>
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default Checkout;