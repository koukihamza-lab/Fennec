import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, ShieldCheck, Lightning } from '@phosphor-icons/react';
import { Button } from '../ui/Button.tsx';
import FennMascot from '../fenn/FennMascot.tsx';

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-secondary)]/30 to-[var(--bg-primary)]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(199,107,74,0.08) 0%, transparent 65%)' }}
          animate={{ scale: [1, 1.15, 1], rotate: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -bottom-48 -left-48 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,168,136,0.06) 0%, transparent 65%)' }}
          animate={{ scale: [1.15, 1, 1.15], rotate: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg mb-6"
              style={{ background: 'var(--brand-bg)' }}
            >
              <Globe size={13} className="text-[var(--brand)]" />
              <span className="text-xs font-semibold text-[var(--brand)]">
                190+ Countries
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-extrabold leading-[1.08] mb-6 text-balance tracking-[-0.03em]">
              {t('hero.headline')}
            </h1>

            <p className="text-lg text-[var(--text-secondary)] max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              {t('hero.subheadline')}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
              <Button size="lg" className="group">
                {t('hero.cta')}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                {t('hero.secondaryCta')}
              </Button>
            </div>

            <div className="flex items-center gap-5 mt-10 justify-center lg:justify-start">
              {[
                { icon: Lightning, text: 'Instant' },
                { icon: ShieldCheck, text: 'Secure' },
                { icon: Globe, text: 'Global' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <item.icon size={13} className="text-[var(--brand)]" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <FennMascot pose="waving" expression="excited" size="xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
