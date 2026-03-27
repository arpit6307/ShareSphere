import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Bootstrap CSS (Sabse pehle import karein taaki custom styles override kar sakein)
import 'bootstrap/dist/css/bootstrap.min.css';

// Global CSS
import './index.css'; 
import './app.css';

// AuthProvider Import (Iske bina login/signup kaam nahi karega)
import { AuthProvider } from './context/AuthContext';

/**
 * ReactDOM.createRoot hamari app ka entry point hai.
 * Humne <AuthProvider> ko <App /> ke bahar rakha hai taaki 
 * poori website mein user ka login status pata chal sake.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);