import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Sun,
  Moon,
  ShoppingCart,
  User,
  List,
  X,
  SignOut,
  SquaresFour,
} from '@phosphor-icons/react';
import { useState } from 'react';
import { useThemeStore } from '../../stores/themeStore.ts';
import { useLanguageStore } from '../../stores/languageStore.ts';
import { useAuthStore } from '../../stores/authStore.ts';
import { useScrollPosition } from '../../hooks/useScrollPosition.ts';
import { useLogout } from '../../hooks/useAuth.ts';
import { cn } from '../../utils/cn.ts';
import FennLogo from '../fenn/FennLogo.tsx';

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'ع' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const { theme, setTheme } = useThemeStore();
  const { language, setLanguage } = useLanguageStore();
  const { isScrolled } = useScrollPosition();
  const { isAuthenticated, user } = useAuthStore();
  const logout = useLogout();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isHome = location.pathname === '/';

  const links = [
    { to: '/plans', label: t('nav.plans') },
    { to: '/support', label: t('nav.support') },
  ];

  const cycleTheme = () => {
    const order: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];
    const idx = order.indexOf(theme);
    setTheme(order[(idx + 1) % order.length]);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled || !isHome
          ? 'glass shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <FennLogo className="h-7 w-auto" />
            <span className="font-display text-lg font-bold text-[var(--text-primary)]">
              FENNEC
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'font-medium text-sm transition-colors hover:text-[var(--brand)]',
                  location.pathname.startsWith(link.to)
                    ? 'text-[var(--brand)]'
                    : 'text-[var(--text-secondary)]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={cycleTheme}
              className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun size={18} className="text-[var(--text-secondary)]" />
              ) : (
                <Moon size={18} className="text-[var(--text-secondary)]" />
              )}
            </button>

            <div className="hidden sm:flex items-center border border-[var(--border-default)] rounded-lg overflow-hidden">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as 'en' | 'fr' | 'ar')}
                  className={cn(
                    'px-2 py-1 text-[11px] font-medium transition-colors',
                    language === lang.code
                      ? 'bg-[var(--brand)] text-[var(--text-inverse)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <Link
              to="/checkout"
              className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors relative"
            >
              <ShoppingCart size={18} className="text-[var(--text-secondary)]" />
            </Link>

            {isAuthenticated && user ? (
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-[var(--brand)] flex items-center justify-center text-xs font-bold text-white">
                    {user.firstName[0]}{user.lastName[0]}
                  </div>
                  <span className="text-sm font-medium text-[var(--text-secondary)] hidden lg:inline">{user.firstName}</span>
                </button>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 w-48 glass border border-[var(--border-default)] rounded-xl shadow-lg overflow-hidden z-50"
                  >
                    <Link
                      to="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-colors"
                    >
                      <SquaresFour size={16} />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { logout(); setUserMenuOpen(false); }}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-colors w-full text-left"
                    >
                      <SignOut size={16} />
                      {t('auth.logout')}
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--brand)] text-[var(--text-inverse)] font-semibold text-sm hover:brightness-110 transition-all"
              >
                <User size={16} weight="bold" />
                {t('nav.login')}
              </Link>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
            >
              {mobileOpen ? (
                <X size={20} className="text-[var(--text-secondary)]" />
              ) : (
                <List size={20} className="text-[var(--text-secondary)]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden glass border-t border-[var(--border-default)]"
        >
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block py-2 font-medium text-[var(--text-secondary)]"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2 border-t border-[var(--border-default)]">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code as 'en' | 'fr' | 'ar');
                    setMobileOpen(false);
                  }}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-sm font-medium transition-colors',
                    language === lang.code
                      ? 'bg-[var(--brand)] text-white'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                  )}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center py-3 rounded-lg bg-[var(--brand)] text-white font-semibold"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block w-full text-center py-3 rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] font-semibold"
                >
                  {t('auth.logout')}
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-3 rounded-lg bg-[var(--brand)] text-white font-semibold"
              >
                {t('nav.login')}
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </header>
  );
}
