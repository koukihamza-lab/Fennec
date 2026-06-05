import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { supabase } from './lib/supabase';
import { useAuthStore } from './stores/authStore';
import type { User } from './types/user';
import MainLayout from './components/layout/MainLayout.tsx';
import LandingPage from './pages/LandingPage.tsx';
import PlansPage from './pages/PlansPage.tsx';
import PlanDetailPage from './pages/PlanDetailPage.tsx';
import CheckoutPage from './pages/CheckoutPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import SignupPage from './pages/SignupPage.tsx';
import DashboardPage from './pages/DashboardPage.tsx';
import SupportPage from './pages/SupportPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

function mapSessionProfile(profile: Record<string, unknown>): User {
  return {
    id: profile.id as string,
    email: profile.email as string,
    firstName: (profile.first_name as string) || '',
    lastName: (profile.last_name as string) || '',
    avatar: (profile.avatar_url as string) || undefined,
    country: (profile.country as string) || undefined,
    phone: (profile.phone as string) || undefined,
    role: (profile.role as User['role']) || 'customer',
    language: (profile.language as User['language']) || 'en',
    theme: (profile.theme as User['theme']) || 'system',
    emailVerified: (profile.email_verified as boolean) || false,
    createdAt: profile.created_at as string,
    status: (profile.status as User['status']) || 'active',
  };
}

export default function App() {
  const setSession = useAuthStore((s) => s.setSession);

  useEffect(() => {
    const initSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setSession(null, null);
        return;
      }
      try {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        if (profile) {
          setSession(mapSessionProfile(profile as unknown as Record<string, unknown>), session.access_token);
          return;
        }
      } catch { /* profile not found */ }
      setSession(null, null);
    };

    initSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setSession(null, null);
        return;
      }
      supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()
        .then(({ data: profile }) => {
          if (profile) {
            setSession(mapSessionProfile(profile as unknown as Record<string, unknown>), session.access_token);
          }
        });
    });

    return () => subscription.unsubscribe();
  }, [setSession]);

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="plans" element={<PlansPage />} />
          <Route path="plans/:planId" element={<PlanDetailPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
          <Route path="dashboard/*" element={<DashboardPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
