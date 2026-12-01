import { useState, useEffect } from 'react';

export type Theme = 'dark' | 'light';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    if (newTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      root.style.colorScheme = 'light';
    }
  };

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('portfolio_theme') as Theme | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
        applyTheme(savedTheme);
      } else {
        const root = document.documentElement;
        if (root.classList.contains('light')) {
          setTheme('light');
          applyTheme('light');
        } else if (root.classList.contains('dark')) {
          setTheme('dark');
          applyTheme('dark');
        } else {
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          const initial: Theme = prefersDark ? 'dark' : 'light';
          setTheme(initial);
          applyTheme(initial);
        }
      }
    } catch {
      applyTheme('dark');
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const nextTheme: Theme = prevTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('portfolio_theme', nextTheme);
      } catch {
        // ignore storage errors
      }
      return nextTheme;
    });
  };

  return { theme, toggleTheme, mounted };
}
