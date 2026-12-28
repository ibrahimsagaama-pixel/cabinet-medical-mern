import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Créer le contexte
const ThemeContext = createContext(null);

// 2. Le Provider donne theme et toggleTheme à tous ses enfants
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'light';
  });

  // À chaque changement de theme : on le sauvegarde et on change la classe du body
  useEffect(() => {
    localStorage.setItem('app_theme', theme);
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Hook personnalisé pour utiliser le contexte dans un composant
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme doit être utilisé dans <ThemeProvider>');
  }
  return context;
}
