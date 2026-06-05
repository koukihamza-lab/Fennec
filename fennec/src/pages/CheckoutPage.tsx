import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Section } from '../components/ui/Section.tsx';
import { Card, CardContent } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Input } from '../components/ui/Input.tsx';
import { ShoppingCart, CaretRight } from '@phosphor-icons/react';
import FennMascot from '../components/fenn/FennMascot.tsx';
import { useCartStore } from '../stores/cartStore.ts';
import { useAuthStore } from '../stores/authStore.ts';
import { useCreateOrder } from '../hooks/useOrders.ts';
import type { PaymentMethod } from '../types/order.ts';

type Step = 'review' | 'info' | 'payment' | 'done';

export default function CheckoutPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { items, total } = useCartStore();
  const { user } = useAuthStore();
  const createOrder = useCreateOrder();

  const [step, setStep] = useState<Step>(items.length === 0 ? 'done' : 'review');
  const [email, setEmail] = useState(user?.email ?? '');
  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);

  const steps: Step[] = ['review', 'info', 'payment', 'done'];
  const currentIdx = steps.indexOf(step);

  const handlePlaceOrder = async () => {
    if (!items[0] || !selectedMethod) return;
    createOrder.mutate(
      {
        planId: items[0].plan.id,
        planName: items[0].plan.name,
        amount: total(),
        currency: 'TND',
        paymentMethod: selectedMethod,
        email,
        firstName,
        lastName,
      },
      {
        onSuccess: () => setStep('done'),
      },
    );
  };

  if (items.length === 0 && step !== 'done') {
    return (
      <Section className="pt-8">
        <div className="max-w-lg mx-auto text-center py-16">
          <FennMascot pose="sitting" expression="sad" size="md" className="mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold mb-2">Cart is empty</h2>
          <p className="text-[var(--text-secondary)] mb-6">Add a plan before checking out.</p>
          <Button onClick={() => navigate('/plans')}>Browse plans</Button>
        </div>
      </Section>
    );
  }

  return (
    <Section className="pt-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                i <= currentIdx ? 'bg-[var(--brand)] text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
              }`}>
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-0.5 ${i < currentIdx ? 'bg-[var(--brand)]' : 'bg-[var(--border-default)]'}`} />
              )}
            </div>
          ))}
        </div>

        <Card>
          <CardContent className="pt-6">
            {step === 'review' && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold mb-3">Review your order</h3>
                {items.map((item) => (
                  <div key={item.plan.id} className="flex items-center gap-3 pb-4 border-b border-[var(--border-default)]">
                    <ShoppingCart size={20} />
                    <div className="flex-1">
                      <p className="font-semibold">{item.plan.name}</p>
                      <p className="text-sm text-[var(--text-muted)]">
                        {item.plan.duration} {item.plan.durationUnit} · {item.plan.countryCount} countries
                      </p>
                    </div>
                    <p className="font-bold">{item.plan.priceTND} TND</p>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-lg pt-2">
                  <span>{t('checkout.total')}</span>
                  <span>{total()} TND</span>
                </div>
                <Button fullWidth onClick={() => setStep('info')} className="mt-4">
                  {t('checkout.continue')}
                  <CaretRight size={16} />
                </Button>
              </div>
            )}

            {step === 'info' && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold mb-3">Your details</h3>
                <Input
                  label="Email"
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
                <Input
                  label={t('auth.firstName')}
                  id="checkout-firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Amira"
                />
                <Input
                  label={t('auth.lastName')}
                  id="checkout-lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Ben Ali"
                />
                <Button fullWidth onClick={() => setStep('payment')} className="mt-2">
                  {t('checkout.continue')}
                  <CaretRight size={16} />
                </Button>
              </div>
            )}

            {step === 'payment' && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold mb-3">{t('checkout.payment')}</h3>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  Total: <span className="font-bold text-[var(--text-primary)]">{total()} TND</span>
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'card' as PaymentMethod, label: t('checkout.cardPayment') },
                    { id: 'flouci' as PaymentMethod, label: t('checkout.flouci') },
                    { id: 'ussd' as PaymentMethod, label: t('checkout.ussd') },
                    { id: 'kash' as PaymentMethod, label: t('checkout.kash') },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`p-4 rounded-xl border text-sm font-medium transition-colors text-left ${
                        selectedMethod === method.id
                          ? 'border-[var(--brand)] bg-[var(--brand)]/5'
                          : 'border-[var(--border-default)] hover:border-[var(--brand)]'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
                <Button
                  fullWidth
                  onClick={handlePlaceOrder}
                  disabled={!selectedMethod || createOrder.isPending}
                  className="mt-4"
                >
                  {createOrder.isPending ? 'Processing...' : t('checkout.payNow')}
                </Button>
                <p className="text-xs text-center text-[var(--text-muted)]">{t('checkout.secureBy')}</p>
              </div>
            )}

            {step === 'done' && (
              <div className="text-center py-8">
                {createOrder.isPending ? (
                  <>
                    <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-[var(--brand)]/10 flex items-center justify-center">
                      <div className="w-8 h-8 border-2 border-[var(--brand)] border-t-transparent rounded-full animate-spin" />
                    </div>
                    <h3 className="font-display text-2xl font-bold mb-2">Processing...</h3>
                    <p className="text-[var(--text-secondary)]">Please wait while we process your order.</p>
                  </>
                ) : items.length > 0 ? (
                  <>
                    <FennMascot pose="excited" expression="excited" size="md" className="mx-auto mb-4" />
                    <h3 className="font-display text-2xl font-bold mb-2">{t('checkout.done')}</h3>
                    <p className="text-[var(--text-secondary)] mb-6">Your eSIM is on its way to your email.</p>
                    <Button onClick={() => navigate('/dashboard')}>
                      {t('nav.dashboard')}
                    </Button>
                  </>
                ) : (
                  <>
                    <FennMascot pose="sitting" expression="sad" size="md" className="mx-auto mb-4" />
                    <h3 className="font-display text-2xl font-bold mb-2">Cart is empty</h3>
                    <p className="text-[var(--text-secondary)] mb-6">Add a plan before checking out.</p>
                    <Button onClick={() => navigate('/plans')}>Browse plans</Button>
                  </>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
