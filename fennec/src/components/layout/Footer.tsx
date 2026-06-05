import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, Envelope, MapPin } from '@phosphor-icons/react';

const footerLinks = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Careers', to: '#' },
      { label: 'Press', to: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', to: '/support' },
      { label: 'Contact Us', to: '/support' },
      { label: 'FAQ', to: '/support' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '#' },
      { label: 'Terms of Service', to: '#' },
      { label: 'Refund Policy', to: '#' },
    ],
  },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-default)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[var(--brand)] flex items-center justify-center text-white font-display font-bold text-sm">
                F
              </div>
              <span className="font-display text-lg font-bold">FENNEC</span>
            </div>
            <p className="text-sm text-[var(--text-muted)] max-w-xs">
              {t('tunisia.desc')}
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-display font-semibold text-sm mb-4 text-[var(--text-primary)]">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-[var(--text-muted)] hover:text-[var(--brand)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border-default)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">{t('footer.rights')}</p>
          <div className="flex items-center gap-4 text-[var(--text-muted)]">
            <a href="#" className="hover:text-[var(--brand)] transition-colors">
              <Globe size={18} />
            </a>
            <a href="#" className="hover:text-[var(--brand)] transition-colors">
              <Envelope size={18} />
            </a>
            <a href="#" className="hover:text-[var(--brand)] transition-colors">
              <MapPin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
