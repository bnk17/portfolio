import { m, useReducedMotion, type Variants } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Copy, Download, FileText, Mail } from 'lucide-react';
import { ContactHeader } from './ContactHeader';
import { ContactRow } from './ContactRow';
import { CopyToast } from './CopyToast';
import { CONTACT_EMAIL, CV_PATHS } from '@/lib/contact/constants';
import { useParisWeather } from '@/lib/contact/useParisWeather';

const panel: Variants = {
  closed: {
    opacity: 0,
    y: -8,
    scale: 0.97,
    transition: { duration: 0.15, ease: 'easeIn' },
    transitionEnd: { visibility: 'hidden' },
  },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    visibility: 'visible',
    transition: {
      duration: 0.22,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.04,
      delayChildren: 0.04,
    },
  },
};

const item: Variants = {
  closed: { opacity: 0, y: 6 },
  open: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

// Reduced motion: keep the show/hide, drop the movement and stagger.
const panelStatic: Variants = {
  closed: { opacity: 0, transitionEnd: { visibility: 'hidden' } },
  open: { opacity: 1, visibility: 'visible', transition: { duration: 0 } },
};
const itemStatic: Variants = {
  closed: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0 } },
};

type Props = {
  open: boolean;
  onCopy: () => void;
  copyTick: number;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
};

export function ContactPopover({
  open,
  onCopy,
  copyTick,
  onPointerEnter,
  onPointerLeave,
}: Props) {
  const { t, i18n } = useTranslation();
  const weather = useParisWeather(open);
  const reduce = useReducedMotion();
  const panelVariants = reduce ? panelStatic : panel;
  const itemVariants = reduce ? itemStatic : item;
  const cvHref = i18n.language.startsWith('fr') ? CV_PATHS.fr : CV_PATHS.en;
  const cvSub = i18n.language.startsWith('fr')
    ? 'PDF · Français · 1 page'
    : 'PDF · English · 1 page';

  return (
    <m.div
      id="pop"
      role="dialog"
      aria-label={t('contact.title')}
      tabIndex={-1}
      className="pop"
      variants={panelVariants}
      initial="closed"
      animate={open ? 'open' : 'closed'}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <m.div variants={{ closed: {}, open: {} }}>
        <m.div variants={itemVariants}>
          <ContactHeader weather={weather} />
        </m.div>
        <m.div variants={itemVariants}>
          <ContactRow
            icon={Mail}
            title={t('contact.hiring')}
            subtitle={CONTACT_EMAIL}
            trailing={Copy}
            onClick={onCopy}
          />
        </m.div>
        <m.div variants={itemVariants}>
          <ContactRow
            icon={FileText}
            title={t('contact.cv')}
            subtitle={cvSub}
            trailing={Download}
            href={cvHref}
            download
          />
        </m.div>
      </m.div>
      <CopyToast tick={copyTick} />
    </m.div>
  );
}
