'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from 'next-themes';
import type { ThemeProviderProps } from 'next-themes/dist/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type AccentTheme = 'default' | 'rose' | 'green' | 'orange' | 'yellow' | 'violet' | 'black' | 'white';
export type BackgroundTheme = string;

interface CustomThemeContextType {
  theme: string | undefined;
  setTheme: (theme: string) => void;
  accent: AccentTheme;
  setAccent: (accent: AccentTheme) => void;
  background: BackgroundTheme;
  setBackground: (background: BackgroundTheme) => void;
  applyTaskbarAccent: boolean;
  setApplyTaskbarAccent: (apply: boolean) => void;
}

const CustomThemeContext = createContext<CustomThemeContextType | undefined>(undefined);

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider 
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      <CustomThemeProvider>{children}</CustomThemeProvider>
    </NextThemesProvider>
  );
}

function CustomThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useNextTheme();
  const [accent, setAccentState] = useState<AccentTheme>('default');
  const [background, setBackgroundState] = useState<BackgroundTheme>('bg-flow-light');
  const [applyTaskbarAccent, setApplyTaskbarAccentState] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const storedAccent = localStorage.getItem('accent-theme') as AccentTheme;
    if (storedAccent) {
      setAccentState(storedAccent);
    }
    const storedBackground = localStorage.getItem('background-theme') as BackgroundTheme;
    if (storedBackground) {
        setBackgroundState(storedBackground);
    } else {
        setBackgroundState('bg-flow-light');
    }
    const storedApplyTaskbarAccent = localStorage.getItem('apply-taskbar-accent');
    if (storedApplyTaskbarAccent) {
      setApplyTaskbarAccentState(JSON.parse(storedApplyTaskbarAccent));
    }
  }, []);

  const setAccent = (newAccent: AccentTheme) => {
    setAccentState(newAccent);
    localStorage.setItem('accent-theme', newAccent);
  };
  
  const setBackground = (newBackground: BackgroundTheme) => {
    setBackgroundState(newBackground);
    localStorage.setItem('background-theme', newBackground);
  }

  const setApplyTaskbarAccent = (apply: boolean) => {
    setApplyTaskbarAccentState(apply);
    localStorage.setItem('apply-taskbar-accent', JSON.stringify(apply));
  };


  useEffect(() => {
    if (isMounted) {
      document.body.classList.remove('theme-rose', 'theme-green', 'theme-orange', 'theme-yellow', 'theme-violet', 'theme-black', 'theme-white');
      if (accent !== 'default') {
        document.body.classList.add(`theme-${accent}`);
      }

      const baseBackgroundId = background.replace('-light', '').replace('-dark', '');
      const darkThemeBackgroundId = `${baseBackgroundId}-dark`;
      const lightThemeBackgroundId = `${baseBackgroundId}-light`;
      
      let backgroundUrl = '';

      if (theme === 'dark') {
        const darkUrl = PlaceHolderImages.find(img => img.id === darkThemeBackgroundId)?.imageUrl;
        if (darkUrl) {
          backgroundUrl = darkUrl;
        } else {
          backgroundUrl = PlaceHolderImages.find(img => img.id === lightThemeBackgroundId)?.imageUrl || '';
        }
      } else {
        backgroundUrl = PlaceHolderImages.find(img => img.id === lightThemeBackgroundId)?.imageUrl || '';
      }

      if (backgroundUrl) {
        document.body.style.backgroundImage = `url(${backgroundUrl})`;
      } else {
        const baseUrl = PlaceHolderImages.find(img => img.id === baseBackgroundId)?.imageUrl;
        if (baseUrl) {
           document.body.style.backgroundImage = `url(${baseUrl})`;
        }
      }
    }
  }, [isMounted, accent, background, theme]);

  return (
    <CustomThemeContext.Provider value={{ theme, setTheme, accent, setAccent, background, setBackground, applyTaskbarAccent, setApplyTaskbarAccent }}>
      {children}
    </CustomThemeContext.Provider>
  );
}


export const useTheme = () => {
    const context = useContext(CustomThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
