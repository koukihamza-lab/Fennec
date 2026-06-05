import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section.tsx';
import { Lightning, Globe, CreditCard, Leaf } from '@phosphor-icons/react';

const features = [
  { icon: Lightning, key: 'instant' },
  { icon: Globe, key: 'countries' },
  { icon: CreditCard, key: 'payment' },
  { icon: Leaf, key: 'tunisian' },
];

export default function WhyFennecSection() {
  const { t } = useTranslation();

  return (
    <Section variant="warm">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {t('whyFennec.title')}
        </h2>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
      >
        {features.map((feat, i) => (
          <motion.div
            key={feat.key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-[var(--brand)]/10 flex items-center justify-center mx-auto mb-4">
              <feat.icon size={28} className="text-[var(--brand)]" />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">
              {t(`whyFennec.${feat.key}`)}
            </h3>
            <p className="text-sm text-[var(--text-muted)]">
              {t(`whyFennec.${feat.key}Desc`)}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
