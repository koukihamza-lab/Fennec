import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section.tsx';
import { ShoppingCart, CreditCard, QrCode, Airplane } from '@phosphor-icons/react';

const steps = [
  { icon: ShoppingCart, key: 'step1' },
  { icon: CreditCard, key: 'step3' },
  { icon: QrCode, key: 'step5' },
  { icon: Airplane, key: 'step6' },
];

export default function HowItWorksSection() {
  const { t } = useTranslation();

  return (
    <Section>
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {t('howItWorks.title')}
        </h2>
        <p className="text-[var(--text-secondary)] max-w-lg mx-auto">
          {t('howItWorks.subtitle', 'Get connected in minutes')}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={step.key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative mb-5">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'var(--brand-bg)' }}
              >
                <step.icon size={26} className="text-[var(--brand)]" />
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-[var(--border-default)]" />
              )}
            </div>
            <span className="text-xs font-semibold text-[var(--brand)] mb-1.5">
              {`0${i + 1}`}
            </span>
            <h3 className="font-display font-bold text-base mb-2">
              {t(`howItWorks.${step.key}Title`)}
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-[220px]">
              {t(`howItWorks.${step.key}Desc`)}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
