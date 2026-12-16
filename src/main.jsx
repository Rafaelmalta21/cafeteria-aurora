import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { storeConfig, applyThemeColors } from './config/store'
import './index.css'
import App from './App.jsx'

// Aplicar cores do tema dinamicamente
applyThemeColors();

// Favicon dinâmico
function updateFavicon() {
  const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
  link.type = 'image/svg+xml';
  link.rel = 'icon';
  link.href = storeConfig.favicon;
  document.head.appendChild(link);
}

// Title dinâmico
function updateTitle(pageTitle = '') {
  const baseTitle = storeConfig.name;
  document.title = pageTitle ? `${pageTitle} | ${baseTitle}` : `${baseTitle} - Painel do Gerente`;
}

// Aplicar modo escuro se configurado
if (storeConfig.features.darkModeDefault) {
  document.documentElement.classList.add('dark');
}

updateFavicon();
updateTitle();

// Expor funções globalmente para uso nos componentes
window.__CAFE_AURORA__ = { updateTitle, updateFavicon, storeConfig };

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)