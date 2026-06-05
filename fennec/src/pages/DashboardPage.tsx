import { useTranslation } from 'react-i18next';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Section } from '../components/ui/Section.tsx';
import { Card, CardContent } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Input } from '../components/ui/Input.tsx';
import { User, WifiHigh, Clock, Download, Copy, Envelope } from '@phosphor-icons/react';
import FennMascot from '../components/fenn/FennMascot.tsx';
import { cn } from '../utils/cn.ts';
import { useAuthStore } from '../stores/authStore.ts';
import { useEsims, useDownloadQr } from '../hooks/useEsims.ts';
import { useOrders } from '../hooks/useOrders.ts';
import { useUpdateProfile } from '../hooks/useAuth.ts';
import { useState } from 'react';

const tabs = [
  { path: '/dashboard', labelKey: 'overview', exact: true },
  { path: '/dashboard/esims', labelKey: 'myEsims' },
  { path: '/dashboard/orders', labelKey: 'orders' },
  { path: '/dashboard/profile', labelKey: 'profile' },
];

export default function DashboardPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const { user } = useAuthStore();

  return (
    <Section className="pt-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-3xl font-bold">{t('dashboard.title')}</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">{user?.email}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const isActive = tab.exact
              ? location.pathname === tab.path
              : location.pathname.startsWith(tab.path);
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors',
                  isActive
                    ? 'bg-[var(--brand)] text-white'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {t(`dashboard.${tab.labelKey}`)}
              </Link>
            );
          })}
        </div>

        <Routes>
          <Route index element={<DashboardOverview />} />
          <Route path="esims" element={<DashboardEsims />} />
          <Route path="orders" element={<DashboardOrders />} />
          <Route path="profile" element={<DashboardProfile />} />
        </Routes>
      </div>
    </Section>
  );
}

function DashboardOverview() {
  const { t } = useTranslation();
  const { data: esimsData } = useEsims();
  const { data: ordersData } = useOrders();
  const { user } = useAuthStore();

  const esims = esimsData ?? [];
  const orders = ordersData ?? [];
  const activeEsims = esims.filter((e) => e.status === 'active').length;

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {[
        { label: t('dashboard.active'), value: String(activeEsims), icon: WifiHigh },
        { label: t('dashboard.orders'), value: String(orders.length), icon: Clock },
        { label: 'Profile', value: user?.firstName ?? '—', icon: User },
      ].map((item) => (
        <Card key={item.label}>
          <CardContent className="flex items-center gap-3 pt-5">
            <div className="w-10 h-10 rounded-lg bg-[var(--brand)]/10 flex items-center justify-center">
              <item.icon size={18} className="text-[var(--brand)]" />
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)]">{item.label}</p>
              <p className="font-bold text-lg">{item.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function DashboardEsims() {
  const { t } = useTranslation();
  const { data: esims, isLoading } = useEsims();
  const downloadQr = useDownloadQr();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="pt-6 space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-24 bg-[var(--bg-secondary)] rounded animate-pulse" />
          ))}
        </CardContent>
      </Card>
    );
  }

  const items = esims ?? [];

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-[var(--text-muted)]">
          <FennMascot pose="sitting" expression="sad" size="md" className="mx-auto mb-4" />
          <p className="py-4">{t('dashboard.noEsims')}</p>
          <Link to="/plans">
            <Button size="sm">Browse plans</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((esim) => (
        <Card key={esim.id}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold">{esim.planName}</h3>
                <p className="text-sm text-[var(--text-muted)]">
                  {esim.countries.slice(0, 3).join(', ')}{esim.countries.length > 3 ? '...' : ''}
                  {' · '}
                  {esim.status === 'active' ? t('dashboard.active') : esim.status}
                </p>
              </div>
              <Badge variant={esim.status === 'active' ? 'success' : esim.status === 'expired' ? 'error' : 'default'} size="sm">
                {esim.status === 'active' ? t('dashboard.active') : esim.status}
              </Badge>
            </div>
            <div className="flex items-center gap-4 mb-3 text-xs text-[var(--text-muted)]">
              <span>{t('dashboard.dataUsed')}: {esim.dataUsed}GB / {esim.dataTotal}GB</span>
              <span>{t('dashboard.expires')}: {new Date(esim.expiresAt).toLocaleDateString()}</span>
            </div>
            <div className="w-full h-1.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--brand)] rounded-full transition-all"
                style={{ width: `${(esim.dataUsed / esim.dataTotal) * 100}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <Button size="sm" onClick={() => downloadQr.mutate(esim.id)}>
                <Download size={14} /> {t('dashboard.downloadQR')}
              </Button>
              <Button size="sm" variant="outline" onClick={() => navigator.clipboard.writeText(esim.activationCode)}>
                <Copy size={14} /> {t('dashboard.copyCode')}
              </Button>
              <Button size="sm" variant="ghost">
                <Envelope size={14} /> {t('dashboard.resendEmail')}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function DashboardOrders() {
  const { t } = useTranslation();
  const { data: orders, isLoading } = useOrders();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="pt-6 space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-16 bg-[var(--bg-secondary)] rounded animate-pulse" />
          ))}
        </CardContent>
      </Card>
    );
  }

  const items = orders ?? [];

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-[var(--text-muted)]">
          <p className="py-8">{t('dashboard.noEsims')}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((order) => (
        <Card key={order.id}>
          <CardContent className="pt-5 flex items-center justify-between">
            <div>
              <p className="font-semibold">{order.planName}</p>
              <p className="text-xs text-[var(--text-muted)]">
                {new Date(order.createdAt).toLocaleDateString()}
                {' · '}
                {order.amount} {order.currency}
                {' · '}
                {order.paymentMethod}
              </p>
            </div>
            <Badge
              variant={
                order.status === 'active' || order.status === 'paid'
                  ? 'success'
                  : order.status === 'failed'
                    ? 'error'
                    : 'default'
              }
              size="sm"
            >
              {order.status}
            </Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function DashboardProfile() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const updateProfileMutation = useUpdateProfile();
  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate({ firstName, lastName, phone });
  };

  return (
    <Card>
      <CardContent className="pt-6 space-y-4">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              id="profile-firstName"
              label={t('auth.firstName')}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <Input
              id="profile-lastName"
              label={t('auth.lastName')}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <Input
            id="profile-email"
            label={t('auth.email')}
            value={user?.email ?? ''}
            disabled
          />
          <Input
            id="profile-phone"
            label="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <Button type="submit" disabled={updateProfileMutation.isPending}>
            {updateProfileMutation.isPending ? 'Saving...' : 'Save changes'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
