import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Section } from '../components/ui/Section.tsx';
import { Card, CardContent } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Input } from '../components/ui/Input.tsx';
import FennMascot from '../components/fenn/FennMascot.tsx';
import { useLogin } from '../hooks/useAuth.ts';

export default function LoginPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loginMutation = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  return (
    <Section className="pt-8 min-h-[80vh] flex items-center">
      <div className="max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <FennMascot pose="waving" expression="happy" size="md" className="mx-auto mb-4" />
          <h1 className="font-display text-2xl font-bold">{t('auth.welcomeBack')}</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardContent className="pt-6 space-y-4">
              <Input
                id="email"
                label={t('auth.email')}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
              <Input
                id="password"
                label={t('auth.password')}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-[var(--text-muted)]">
                  <input type="checkbox" className="rounded border-[var(--border-default)]" />
                  {t('auth.rememberMe')}
                </label>
                <a href="#" className="text-[var(--brand)] hover:underline">{t('auth.forgotPassword')}</a>
              </div>
              <Button fullWidth type="submit" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? 'Signing in...' : t('nav.login')}
              </Button>
              <p className="text-sm text-center text-[var(--text-muted)]">
                {t('auth.noAccount')}{' '}
                <Link to="/signup" className="text-[var(--brand)] hover:underline">{t('nav.signup')}</Link>
              </p>
            </CardContent>
          </Card>
        </form>
      </div>
    </Section>
  );
}
