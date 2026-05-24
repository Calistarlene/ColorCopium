import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react';
import { PaletteProvider } from '../src/context/PalleteContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PaletteProvider>
    <App />
    </PaletteProvider>
  </React.StrictMode>,
)
