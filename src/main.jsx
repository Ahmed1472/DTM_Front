import React from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { RouterProvider } from 'react-router-dom';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

import Preloader from './Shared/Preloader/Preloader';
import './index.css';
import router from './Router/router';

// ✅ Replace with your actual Stripe public key
const stripePromise = loadStripe('pk_test_YOUR_PUBLIC_KEY');

const container = document.getElementById('root');
const root = createRoot(container);

const helmetContext = {};

root.render(
  <React.StrictMode>
    <HelmetProvider context={helmetContext}>
      <Elements stripe={stripePromise}>
        <Preloader />
        <RouterProvider router={router} />
      </Elements>
    </HelmetProvider>
  </React.StrictMode>
);
