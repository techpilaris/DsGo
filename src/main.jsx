import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Style/main.scss'
import App from './App.jsx'
import 'leaflet/dist/leaflet.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// ---- REGISTRO DO SERVICE WORKER ----
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(reg => console.log('SW registrado com sucesso:', reg))
      .catch(err => console.error('Erro ao registrar SW:', err));
  });
}