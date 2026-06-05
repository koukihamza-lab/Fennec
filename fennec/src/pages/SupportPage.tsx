import { useTranslation } from 'react-i18next';
import { Section } from '../components/ui/Section.tsx';
import { Card, CardContent } from '../components/ui/Card.tsx';
import { ChatCircle, Question, Envelope } from '@phosphor-icons/react';
import FennMascot from '../components/fenn/FennMascot.tsx';

export default function SupportPage() {
  const { t } = useTranslation();

  return (
    <Section className="pt-8">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <FennMascot pose="listening" expression="neutral" size="md" className="mx-auto mb-4" />
        <h1 className="font-display text-3xl font-bold mb-2">{t('support.title')}</h1>
        <p className="text-[var(--text-muted)]">{t('fenn.chat')}</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {[
          { icon: ChatCircle, title: t('support.chat'), desc: 'Fast replies, 2 min average' },
          { icon: Question, title: t('support.faq'), desc: 'Browse common questions' },
          { icon: Envelope, title: t('support.contact'), desc: 'team@fennec.tn' },
        ].map((item) => (
          <Card key={item.title} hover>
            <CardContent className="text-center pt-6">
              <div className="w-12 h-12 rounded-xl bg-[var(--brand)]/10 flex items-center justify-center mx-auto mb-3">
                <item.icon size={22} className="text-[var(--brand)]" />
              </div>
              <h3 className="font-bold text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-[var(--text-muted)]">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
