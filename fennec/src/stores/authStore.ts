import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { User } from '../types/user';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  login: (user: User, token: string) => void;
  logout: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  setSession: (user: User | null, token: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isInitialized: false,

  login: (user, token) => {
    set({ user, token, isAuthenticated: true, isInitialized: true });
  },

  logout: async () => {
    await supabase.auth.signOut().catch(() => {});
    set({ user: null, token: null, isAuthenticated: false });
  },

  updateUser: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),

  setSession: (user, token) => {
    set({
      user,
      token,
      isAuthenticated: !!user,
      isInitialized: true,
    });
  },
}));
