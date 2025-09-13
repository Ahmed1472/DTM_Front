import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElements,
  useStripes,
  useElements,
} from "@stripe/react-stripe-js";
import axios from "axios";
const stripePromise = loadStripe("pk_live_51QZ1PZG8tVfQhNR9rIkbGoMHlrxMEtzZuvPBg0BhjIegrjR34AKROd4AJrxnLQ1ynyvGZW4EUsyX6MbDu1Z53kEb00vrWfxJlC");

const StripePayment = ({ service }) => {
  const stripe = useStripes();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    const { data: clientSecret } = await axios.post("", {
      amount: service.price,
    });

    const result = await stripe.confirmPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElements),
        billing_details: {
          name: service.name,
        },
      },
    });
    if (result.error) {
      alert(result.error.message);
      setProcessing(false);
    } else {
      if (result.paymentIntent.status === "succeeded") {
        setSuccess(true);
        alert("Payment Successful...");
      }
      setProcessing(false);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Pay for {service.name}</h2>
      <p>Amount: {service.price}</p>
    </form>
  );
};

export default StripePayment;
