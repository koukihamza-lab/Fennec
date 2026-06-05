import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Section } from '../components/ui/Section.tsx';
import { Card, CardContent } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Input } from '../components/ui/Input.tsx';
import FennMascot from '../components/fenn/FennMascot.tsx';
import { useSignup } from '../hooks/useAuth.ts';

export default function SignupPage() {
  const { t } = useTranslation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signupMutation = useSignup();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signupMutation.mutate({ firstName, lastName, email, password });
  };

  return (
    <Section className="pt-8 min-h-[80vh] flex items-center">
      <div className="max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <FennMascot pose="excited" expression="excited" size="md" className="mx-auto mb-4" />
          <h1 className="font-display text-2xl font-bold">{t('fenn.welcome')}</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  id="firstName"
                  label={t('auth.firstName')}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
                <Input
                  id="lastName"
                  label={t('auth.lastName')}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
              <Input
                id="email"
                label={t('auth.email')}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
              <label className="flex items-start gap-2 text-sm text-[var(--text-muted)]">
                <input type="checkbox" className="mt-1 rounded border-[var(--border-default)]" required />
                <span>{t('auth.agreeTerms')}</span>
              </label>
              <Button fullWidth type="submit" disabled={signupMutation.isPending}>
                {signupMutation.isPending ? 'Creating account...' : t('nav.signup')}
              </Button>
              <p className="text-sm text-center text-[var(--text-muted)]">
                {t('auth.haveAccount')}{' '}
                <Link to="/login" className="text-[var(--brand)] hover:underline">{t('nav.login')}</Link>
              </p>
            </CardContent>
          </Card>
        </form>
      </div>
    </Section>
  );
}
