import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Globe, Clock, WifiHigh, CheckCircle, Lightning } from '@phosphor-icons/react';
import { Section } from '../components/ui/Section.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import FennMascot from '../components/fenn/FennMascot.tsx';
import { Card, CardContent } from '../components/ui/Card.tsx';
import { usePlan } from '../hooks/usePlans.ts';
import { useCartStore } from '../stores/cartStore.ts';

export default function PlanDetailPage() {
  const { planId } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = usePlan(planId);
  const addItem = useCartStore((s) => s.addItem);

  if (isLoading) {
    return (
      <Section className="pt-8">
        <div className="max-w-4xl mx-auto">
          <div className="h-4 w-24 bg-[var(--bg-secondary)] rounded animate-pulse mb-6" />
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="h-6 w-20 bg-[var(--bg-secondary)] rounded animate-pulse" />
              <div className="h-10 w-48 bg-[var(--bg-secondary)] rounded animate-pulse" />
              <div className="h-14 w-28 bg-[var(--bg-secondary)] rounded animate-pulse" />
            </div>
          </div>
        </div>
      </Section>
    );
  }

  const plan = data?.data;
  if (!plan) {
    return (
      <Section className="pt-8 text-center">
        <FennMascot pose="sitting" expression="sad" size="lg" className="mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold mb-2">Plan not found</h2>
        <Link to="/plans" className="text-[var(--brand)] hover:underline">{t('plans.seeAll')}</Link>
      </Section>
    );
  }

  const handleBuy = () => {
    addItem(plan);
    navigate('/checkout');
  };

  return (
    <Section className="pt-8">
      <Link to="/plans" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] mb-6">
        <ArrowLeft size={16} />
        {t('plans.seeAll')}
      </Link>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          {plan.badge && (
            <Badge variant="brand" size="sm" className="mb-3">
              {plan.badge === 'popular' ? t('plans.popularBadge') : plan.badge === 'hot' ? 'Hot' : 'New'}
            </Badge>
          )}
          <h1 className="font-display text-4xl font-bold mb-2">{plan.name}</h1>
          <p className="text-[var(--text-secondary)] mb-4">{plan.description}</p>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-5xl font-bold">{plan.priceTND}</span>
            <span className="text-lg text-[var(--text-muted)]">{plan.currency}</span>
          </div>

          <div className="space-y-4 mb-8">
            {[
              { icon: WifiHigh, label: `${plan.dataAmount} ${plan.dataUnit} · ${plan.speed}` },
              { icon: Clock, label: `${plan.duration} ${plan.durationUnit}` },
              { icon: Globe, label: `${plan.countryCount} countries` },
              { icon: Lightning, label: `Instant activation` },
              { icon: CheckCircle, label: `No physical SIM needed` },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--brand)]/10 flex items-center justify-center">
                  <item.icon size={18} className="text-[var(--brand)]" />
                </div>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button size="lg" onClick={handleBuy}>{t('plans.buy')}</Button>
            <Button size="lg" variant="outline">Add to cart</Button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <FennMascot pose="excited" expression="excited" size="xl" />
          {plan.countries.length > 0 && (
            <Card className="w-full max-w-sm">
              <CardContent className="pt-5">
                <p className="text-sm font-semibold mb-2">Coverage includes:</p>
                <div className="flex flex-wrap gap-1.5">
                  {plan.countries.map((c) => (
                    <span key={c} className="text-xs px-2 py-1 rounded-md bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                      {c}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Section>
  );
}
