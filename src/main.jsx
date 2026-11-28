import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Wiki } from './app/Wiki.jsx';
import { LanguageProvider } from './app/language.jsx';
import './tailwind.generated.css';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider><Wiki /></LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
