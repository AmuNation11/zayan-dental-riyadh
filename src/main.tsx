import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyBrandTheme } from './utils/theme';
import './index.css';
import App from './App';

// Apply single-file brand colors before first paint
applyBrandTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
