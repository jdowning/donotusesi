import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { NewspeakProvider } from './context/NewspeakContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NewspeakProvider>
      <App />
    </NewspeakProvider>
  </StrictMode>,
);
