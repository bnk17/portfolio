import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Moon, Sun } from 'lucide-react';
import {
  applyMode,
  getStoredMode,
  getSystemMode,
  toggleMode,
} from '@/lib/theme';

/** Icon swap is done in CSS on [data-mode], so the button needs no state. */
export function ThemeToggle() {
  const { t } = useTranslation();

  useEffect(() => {
    // Follow the system until the user has chosen a mode themselves.
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (getStoredMode() === null) applyMode(getSystemMode());
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'd' || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }
      toggleMode();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <button
      type="button"
      className="ib"
      aria-label={t('nav.theme')}
      title={t('nav.theme')}
      onClick={toggleMode}
    >
      <Sun className="ib-sun" size={16} strokeWidth={1.75} aria-hidden="true" />
      <Moon
        className="ib-moon"
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
}
