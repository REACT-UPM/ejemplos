import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

// Deja sin comentar solo la versión que quieras ver y guarda el fichero.
// La ordenada y la desordenada hacen exactamente lo mismo.
import App from './ordenada/App.jsx'
// import App from './desordenada/App.jsx'

// Para practicar: otra aplicación que funciona y está por ordenar
// import App from './ejercicio/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
