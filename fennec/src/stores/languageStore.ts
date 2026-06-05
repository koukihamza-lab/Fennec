import { create } from 'zustand';

type Language = 'en' | 'fr' | 'ar';

interface LanguageState {
  language: Language;
  dir: 'ltr' | 'rtl';
  setLanguage: (lang: Language) => void;
}

const stored = localStorage.getItem('fennec-language') as Language | null;
const initial = stored || 'en';

export const useLanguageStore = create<LanguageState>((set) => ({
  language: initial,
  dir: initial === 'ar' ? 'rtl' : 'ltr',
  setLanguage: (language) => {
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    localStorage.setItem('fennec-language', language);
    set({ language, dir });
  },
}));

document.documentElement.lang = initial;
document.documentElement.dir = initial === 'ar' ? 'rtl' : 'ltr';
