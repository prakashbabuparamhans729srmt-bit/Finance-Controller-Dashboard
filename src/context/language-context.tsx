
"use client"

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type LanguageCode = 'hi' | 'bn' | 'mr' | 'ta' | 'te' | 'gu' | 'pa' | 'kn' | 'ml' | 'as' | 'or' | 'ne' | 'ko' | 'mn' | 'br' | 'do' | 'sd' | 'sat' | 'mai' | 'sa';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('hi');

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
