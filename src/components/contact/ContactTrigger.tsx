import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ContactPopover } from './ContactPopover';
import { CONTACT_EMAIL } from '@/lib/contact/constants';
import { copyText } from '@/lib/contact/copyText';

const CLOSE_DELAY_MS = 220;

/** Contact button plus its popover. Hover (mouse), tap (touch) and keyboard. */
export function ContactTrigger() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [copyTick, setCopyTick] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pointerType = useRef('');
  const closeTimer = useRef<number | undefined>(undefined);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const openNow = () => {
    cancelClose();
    setOpen(true);
  };
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(
      () => setOpen(false),
      CLOSE_DELAY_MS
    );
  };

  const copyEmail = async () => {
    if (await copyText(CONTACT_EMAIL)) setCopyTick((n) => n + 1);
  };

  useEffect(() => cancelClose, []);

  // Outside click closes the menu.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // C copies the email (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'c' || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }
      setOpen(true);
      void copyEmail();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="contact"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') openNow();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') closeSoon();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="nl"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="pop"
        onPointerDown={(e) => {
          pointerType.current = e.pointerType;
        }}
        onClick={(e) => {
          // detail === 0: keyboard. Touch toggles. Mouse hover already opened it.
          if (e.detail === 0 || pointerType.current !== 'mouse') {
            setOpen((o) => !o);
          } else {
            openNow();
          }
        }}
      >
        {t('nav.contact')}
      </button>
      <ContactPopover
        open={open}
        onCopy={copyEmail}
        copyTick={copyTick}
        onPointerEnter={openNow}
        onPointerLeave={closeSoon}
      />
    </div>
  );
}
