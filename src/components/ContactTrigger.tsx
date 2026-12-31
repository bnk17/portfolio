import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Contact menu trigger. Opens on mouse hover, click/tap and keyboard.
 * The menu popover itself (id "pop") is added in a later section.
 */
export function ContactTrigger() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const pointerType = useRef<string>('');

  return (
    <button
      type="button"
      className="nl"
      aria-haspopup="true"
      aria-expanded={open}
      aria-controls="pop"
      onPointerDown={(e) => {
        pointerType.current = e.pointerType;
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setOpen(false);
      }}
      onClick={(e) => {
        // detail === 0 means keyboard/programmatic activation: toggle.
        // Mouse hover already opened the menu, so a mouse click keeps it open.
        if (e.detail === 0 || pointerType.current !== 'mouse') {
          setOpen((o) => !o);
        } else {
          setOpen(true);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      {t('nav.contact')}
    </button>
  );
}
