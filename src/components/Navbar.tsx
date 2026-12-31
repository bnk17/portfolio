import { useTranslation } from 'react-i18next';
import { Combine } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { ContactTrigger } from './ContactTrigger';

const SECTION_LINKS = [
  { id: 'skills', key: 'nav.stack', className: 'nl-stack' },
  { id: 'projects', key: 'nav.projects', className: '' },
  { id: 'experience', key: 'nav.experience', className: '' },
] as const;

export function Navbar() {
  const { t } = useTranslation();

  return (
    <header className="bar">
      <div className="bar-in">
        <a
          href="/#top"
          className="brand group"
          aria-label={t('nav.home')}
        >
          <Combine className="size-6 text-zinc-900 transition-transform duration-300 group-hover:rotate-12 group-hover:text-blue-600" />
        </a>

        <nav aria-label={t('nav.main')} className="nav-r">
          {SECTION_LINKS.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              className={`nl ${link.className}`}
            >
              {t(link.key)}
            </a>
          ))}
          <ContactTrigger />
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
