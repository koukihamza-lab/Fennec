import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Section } from '../components/ui/Section.tsx';
import { Button } from '../components/ui/Button.tsx';
import { ArrowLeft } from '@phosphor-icons/react';
import FennMascot from '../components/fenn/FennMascot.tsx';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <Section className="min-h-[70vh] flex items-center justify-center pt-8">
      <div className="text-center">
        <FennMascot pose="sitting" expression="sad" size="lg" className="mx-auto mb-6" />
        <h1 className="font-display text-4xl font-bold mb-4">404</h1>
        <p className="text-[var(--text-secondary)] mb-8 max-w-md mx-auto">
          {t('fenn.error404')}
        </p>
        <Link to="/">
          <Button>
            <ArrowLeft size={16} />
            {t('fenn.welcome')}
          </Button>
        </Link>
      </div>
    </Section>
  );
}
