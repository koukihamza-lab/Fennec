import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section.tsx';
import { Button } from '../ui/Button.tsx';
import { Flag, ArrowRight } from '@phosphor-icons/react';

export default function TunisiaSection() {
  const { t } = useTranslation();

  return (
    <Section variant="alt">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
          <Flag size={28} className="text-red-500" weight="fill" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {t('tunisia.title')}
        </h2>
        <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto mb-8">
          {t('tunisia.desc')}
        </p>
        <Button variant="outline" size="lg" className="group">
          {t('tunisia.about')}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Button>
      </motion.div>
    </Section>
  );
}
