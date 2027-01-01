import { Braces, Eye, FlaskConical, Mail, UserCheck } from 'lucide-react';
import { Trans, useTranslation } from 'react-i18next';
import { GateItem } from './GateItem';
import { IntroChip } from './IntroChip';
import { CONTACT_EMAIL } from '@/lib/contact/constants';
import { LINKEDIN_PATH } from '@/lib/brandIcons';

const LINKEDIN_URL = 'https://www.linkedin.com/in/borisnkuako';

/** Intro copy with four inline icon chips, each kept with its first word. */
export function Hero() {
  const { t } = useTranslation();
  const experienceLink = <a href="#experience" className="hero-link" />;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-name">
        {t('hero.name')}
      </h1>
      <p id="about" className="hero-intro">
        <span className="hero-lead">
          <Trans
            i18nKey="hero.lead"
            components={{
              company: experienceLink,
              previous: experienceLink,
              br: <br />,
              stack: <span className="hero-stack" />,
            }}
          />
        </span>{' '}
        <span className="hero-rest">
          <Trans
            i18nKey="hero.rest"
            components={{
              br: <br />,
              green: <IntroChip tone="green">{''}</IntroChip>,
              blue: <IntroChip tone="blue">{''}</IntroChip>,
              orange: <IntroChip tone="orange">{''}</IntroChip>,
              violet: <IntroChip tone="violet">{''}</IntroChip>,
              review: <GateItem icon={Eye} />,
              typing: <GateItem icon={Braces} />,
              tests: <GateItem icon={FlaskConical} />,
              oversight: <GateItem icon={UserCheck} />,
            }}
          />
        </span>
      </p>
      <div className="hero-actions">
        <a className="btn btn-primary" href={`mailto:${CONTACT_EMAIL}`}>
          <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
          {t('hero.contact')}
        </a>
        <a
          className="btn btn-linkedin"
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            className="btn-logo"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path d={LINKEDIN_PATH} fill="currentColor" />
          </svg>
          {t('hero.linkedin')}
        </a>
      </div>
    </section>
  );
}
