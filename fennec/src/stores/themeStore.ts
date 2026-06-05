import { create } from 'zustand';

type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
}

const getSystemTheme = (): 'light' | 'dark' =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const getResolvedTheme = (theme: Theme): 'light' | 'dark' =>
  theme === 'system' ? getSystemTheme() : theme;

const applyTheme = (resolved: 'light' | 'dark') => {
  document.documentElement.classList.toggle('dark', resolved === 'dark');
};

const stored = localStorage.getItem('fennec-theme') as Theme | null;
const initial = stored || 'light';
applyTheme(getResolvedTheme(initial));

export const useThemeStore = create<ThemeState>((set) => ({
  theme: initial,
  resolvedTheme: getResolvedTheme(initial),
  setTheme: (theme) => {
    const resolved = getResolvedTheme(theme);
    applyTheme(resolved);
    localStorage.setItem('fennec-theme', theme);
    set({ theme, resolvedTheme: resolved });
  },
}));

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  const state = useThemeStore.getState();
  if (state.theme === 'system') {
    const resolved = getSystemTheme();
    applyTheme(resolved);
    useThemeStore.setState({ resolvedTheme: resolved });
  }
});
