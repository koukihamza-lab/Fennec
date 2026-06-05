import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Clock, WifiHigh, ArrowRight } from '@phosphor-icons/react';
import { Button } from '../ui/Button.tsx';
import { Badge } from '../ui/Badge.tsx';
import { Card, CardContent, CardFooter } from '../ui/Card.tsx';
import { Section } from '../ui/Section.tsx';
import { useFeaturedPlans } from '../../hooks/usePlans.ts';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturedPlansSection() {
  const { t } = useTranslation();
  const { data, isLoading } = useFeaturedPlans();
  const plans = data?.data ?? [];

  return (
    <Section variant="alt">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {t('plans.title')}
        </h2>
        <p className="text-[var(--text-secondary)] max-w-lg mx-auto">
          {t('plans.popular')}
        </p>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="h-5 w-20 bg-[var(--bg-secondary)] rounded animate-pulse mb-4" />
                <div className="h-7 w-32 bg-[var(--bg-secondary)] rounded animate-pulse mb-2" />
                <div className="h-9 w-24 bg-[var(--bg-secondary)] rounded animate-pulse mb-4" />
                <div className="space-y-2">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="h-4 w-40 bg-[var(--bg-secondary)] rounded animate-pulse" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {plans.map((plan) => (
            <motion.div key={plan.id} variants={cardVariants}>
              <Card
                hover
                className={plan.badge === 'popular' ? 'relative ring-2 ring-[var(--brand)]' : ''}
              >
                {plan.badge === 'popular' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="brand" size="sm">
                      {t('plans.popularBadge')}
                    </Badge>
                  </div>
                )}
                <CardContent className="pt-6">
                  {plan.badge && plan.badge !== 'popular' && (
                    <Badge variant="brand" size="sm" className="mb-3">
                      {plan.badge === 'hot' ? 'Hot' : 'New'}
                    </Badge>
                  )}
                  <h3 className="font-display text-xl font-bold mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold">{plan.priceTND}</span>
                    <span className="text-sm text-[var(--text-muted)]">{plan.currency}</span>
                  </div>

                  <div className="space-y-2.5 mb-6">
                    <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                      <WifiHigh size={16} className="text-[var(--brand)]" />
                      <span>{plan.dataAmount} {plan.dataUnit}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                      <Clock size={16} className="text-[var(--brand)]" />
                      <span>{plan.duration} {plan.durationUnit}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                      <Globe size={16} className="text-[var(--brand)]" />
                      <span>{plan.countryCount} {t('plans.countries')}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to={`/plans/${plan.id}`} className="w-full">
                    <Button fullWidth size="md">
                      {t('plans.buy')}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      <div className="text-center mt-8">
        <Link to="/plans">
          <Button variant="ghost" size="lg" className="group">
            {t('plans.seeAll')}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </Section>
  );
}
