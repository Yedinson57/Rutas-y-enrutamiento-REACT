import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Importamos el componente principal configurado arriba

// Buscamos el elemento con id 'root' en el index.html y renderizamos la App
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);