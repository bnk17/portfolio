import { Mail } from 'lucide-react';
import { IntroChip } from './IntroChip';
import { CONTACT_EMAIL } from '@/lib/contact/constants';
import { LINKEDIN_PATH } from '@/lib/brandIcons';

const LINKEDIN_URL = 'https://www.linkedin.com/in/borisnkuako';

/** Intro copy with four inline icon chips, each kept with its first word. */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-name">
        Boris N'Kuako
      </h1>
      <p id="about" className="hero-intro">
        <span className="hero-lead">
          Fullstack engineer (TypeScript, Node.js, React) at{' '}
          <a href="#experience" className="hero-link">
            Mywip
          </a>
          , previously{' '}
          <a href="#experience" className="hero-link">
            Propershot
          </a>
          .
        </span>{' '}
        <span className="hero-rest">
          I{' '}
          <IntroChip
            tone="green"
            phrase="work closely with Product and Design"
          />{' '}
          to{' '}
          <IntroChip
            tone="blue"
            phrase="turn business goals into reliable production systems"
          />
          , <IntroChip tone="orange" phrase="own features end to end" />, and{' '}
          <IntroChip tone="violet" phrase="use Claude Code and Codex" /> as
          tightly scoped assistants gated by strict typing rules, reviews, and
          tests.
        </span>
      </p>
      <div className="hero-actions">
        <a className="btn btn-primary" href={`mailto:${CONTACT_EMAIL}`}>
          <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
          Get in touch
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
          LinkedIn
        </a>
      </div>
    </section>
  );
}
