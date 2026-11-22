import { createContext, useContext, useEffect, useState } from 'react';
import { meta } from '../data/artifacts';

const NewspeakContext = createContext(null);

export function NewspeakProvider({ children }) {
  // 'AI' = Statutory Reality (Oldspeak) · 'SI' = Executive Mandate (Newspeak)
  const [mode, setMode] = useState('AI');
  const toggle = () => setMode((m) => (m === 'AI' ? 'SI' : 'AI'));

  // Dynamically update document.title when the Override is switched.
  useEffect(() => {
    document.title = mode === 'SI' ? meta.title_override : meta.title_default;
  }, [mode]);

  return (
    <NewspeakContext.Provider value={{ mode, toggle }}>
      {children}
    </NewspeakContext.Provider>
  );
}

export function useNewspeak() {
  const ctx = useContext(NewspeakContext);
  if (!ctx) throw new Error('useNewspeak must be used within NewspeakProvider');
  return ctx;
}
