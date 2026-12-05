import React from 'react';
import { createRoot } from 'react-dom/client';
import 'normalize.css';
import './index.css';
import App from './App';
createRoot(document.getElementById('root')).render(<App />);
// The original CRA worker was disabled; unregister any old registration on this origin.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    for (const registration of registrations) {
      if (registration.scope === new URL('./', window.location.href).href &&
          registration.active?.scriptURL === new URL('/service-worker.js', window.location.origin).href) {
        registration.unregister();
      }
    }
  }).catch(() => {});
}
