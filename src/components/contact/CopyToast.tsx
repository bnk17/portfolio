import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CONTACT_EMAIL } from '@/lib/contact/constants';

const VISIBLE_MS = 2000;

/** Confirmation under the menu. `tick` changes on every successful copy. */
export function CopyToast({ tick }: { tick: number }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (tick === 0) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [tick]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key={tick}
          role="status"
          className="toast"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.15 }}
        >
          {t('contact.copied', { email: CONTACT_EMAIL })}
        </m.div>
      )}
    </AnimatePresence>
  );
}
