import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/Card.tsx';
import { Section } from '../ui/Section.tsx';
import { Star } from '@phosphor-icons/react';

const testimonials = [
  {
    name: 'Amira B.',
    location: 'Tunis',
    text: 'Perfect for my Europe trip! Activated in 2 minutes in Paris.',
    rating: 5,
  },
  {
    name: 'Mehdi K.',
    location: 'Sfax',
    text: 'Finally, a Tunisian eSIM. No more searching for physical SIMs abroad.',
    rating: 5,
  },
  {
    name: 'Sarra M.',
    location: 'Sousse',
    text: 'The Flouci payment worked instantly. Highly recommend!',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const { t } = useTranslation();

  return (
    <Section>
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {t('testimonials.title')}
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="space-y-3 pt-5">
                <div className="flex gap-1">
                  {Array.from({ length: item.rating }).map((_, j) => (
                    <Star key={j} size={14} weight="fill" className="text-[var(--brand)]" />
                  ))}
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  "{item.text}"
                </p>
                <div>
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{item.location}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
