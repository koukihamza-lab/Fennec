import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MagnifyingGlass, Funnel } from '@phosphor-icons/react';
import { Section } from '../components/ui/Section.tsx';
import { Card, CardContent, CardFooter } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Button } from '../components/ui/Button.tsx';
import FennMascot from '../components/fenn/FennMascot.tsx';
import { usePlans } from '../hooks/usePlans.ts';

export default function PlansPage() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const { data, isLoading } = usePlans();

  const allPlans = data?.data ?? [];
  const filtered = allPlans.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Section className="pt-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold">{t('plans.title')}</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">{t('plans.popular')}</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder={t('plans.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 pl-9 pr-4 py-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
            />
          </div>
          <button className="p-2 rounded-xl border border-[var(--border-default)] hover:bg-[var(--bg-secondary)]">
            <Funnel size={18} className="text-[var(--text-secondary)]" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardContent className="pt-6 space-y-3">
                <div className="h-5 w-20 bg-[var(--bg-secondary)] rounded animate-pulse" />
                <div className="h-6 w-32 bg-[var(--bg-secondary)] rounded animate-pulse" />
                <div className="h-8 w-20 bg-[var(--bg-secondary)] rounded animate-pulse" />
                {[1, 2, 3].map((j) => (
                  <div key={j} className="h-4 w-40 bg-[var(--bg-secondary)] rounded animate-pulse" />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((plan) => (
            <motion.div key={plan.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Link to={`/plans/${plan.id}`}>
                <Card hover className={plan.badge === 'popular' ? 'ring-2 ring-[var(--brand)]' : ''}>
                  <CardContent className="pt-6">
                    {plan.badge && (
                      <Badge variant="brand" size="sm" className="mb-3">
                        {plan.badge === 'popular' ? t('plans.popularBadge') : plan.badge === 'hot' ? 'Hot' : 'New'}
                      </Badge>
                    )}
                    <h3 className="font-display text-xl font-bold mb-1">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-3xl font-bold">{plan.priceTND}</span>
                      <span className="text-sm text-[var(--text-muted)]">TND</span>
                    </div>
                    <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                      <p>{plan.speed} · {plan.dataAmount} {plan.dataUnit}</p>
                      <p>{plan.duration} {plan.durationUnit}</p>
                      <p>{plan.countryCount} {t('plans.countries')}</p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button fullWidth>{t('plans.buy')}</Button>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="text-center py-16">
          <FennMascot pose="sitting" expression="sad" size="md" className="mx-auto mb-4" />
          <p className="text-[var(--text-muted)]">No plans found</p>
        </div>
      )}
    </Section>
  );
}
