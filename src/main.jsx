import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { storeConfig, applyThemeColors } from './config/store'
import './index.css'
import App from './App.jsx'

// Aplicar cores do tema dinamicamente
applyThemeColors();

// Aplicar modo escuro se configurado
if (storeConfig.features.darkModeDefault) {
  document.documentElement.classList.add('dark');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)