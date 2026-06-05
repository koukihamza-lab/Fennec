import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Section } from '../ui/Section.tsx';
import { Plus } from '@phosphor-icons/react';
import { cn } from '../../utils/cn.ts';

const faqs = [
  { q: 'What is an eSIM?', a: 'An eSIM is a digital SIM that lets you activate a mobile plan without a physical SIM card.' },
  { q: 'Which phones support eSIM?', a: 'Most modern phones from 2019+ support eSIM, including iPhone XS+, Samsung S20+, Google Pixel 3+, and more.' },
  { q: 'How do I activate my eSIM?', a: 'You will receive a QR code by email. Go to Settings > Cellular > Add eSIM on iPhone, or Settings > Connections > SIM Manager on Android.' },
  { q: 'Can I keep my Tunisian number?', a: 'Yes! eSIM works alongside your physical Tunisie Telecom SIM. You keep your number and add data for travel.' },
  { q: 'How do I pay?', a: 'We accept bank cards (CIB, international), Flouci, Kash, and USSD phone credit from Tunisie Telecom.' },
  { q: 'What if I need help?', a: 'Our support team is available via live chat, email, and phone. We respond in under 2 hours.' },
];

export default function FAQSection() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section>
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {t('faq.title')}
        </h2>
      </div>

      <div className="max-w-2xl mx-auto space-y-3">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className={cn(
              'rounded-2xl border border-[var(--border-default)] overflow-hidden transition-colors',
              openIndex === i ? 'bg-[var(--bg-card)]' : 'bg-transparent'
            )}
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-medium text-sm">{faq.q}</span>
              <motion.div
                animate={{ rotate: openIndex === i ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <Plus size={16} className="text-[var(--text-muted)] shrink-0" />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm text-[var(--text-muted)] leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}
