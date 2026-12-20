import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { CajaPage } from './pages/caja.tsx';
import { PanelPage } from './pages/panel.tsx';
import { ThemeModeProvider } from './theme-mode.tsx';

const root = document.getElementById('root');
if (!root) throw new Error('Falta #root en index.html');

createRoot(root).render(
  <StrictMode>
    <ThemeModeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/caja" replace />} />
          <Route path="/caja" element={<CajaPage />} />
          <Route path="/panel/*" element={<PanelPage />} />
          <Route path="*" element={<Navigate to="/caja" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeModeProvider>
  </StrictMode>,
);
