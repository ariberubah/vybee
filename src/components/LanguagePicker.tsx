import { useId, useLayoutEffect, useRef, useState } from 'react';
import { Dialog } from './Dialog';

export function LanguagePicker() {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ left: 16, top: 72 });
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const bounds = trigger.current?.getBoundingClientRect();
      if (!bounds) return;
      setPosition({
        left: Math.max(16, Math.min(bounds.right - 288, window.innerWidth - 304)),
        top: Math.max(16, Math.min(bounds.bottom + 12, window.innerHeight - 280)),
      });
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open]);
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="language-trigger"
        aria-label="Language"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(true)}
      >
        <span className="language-code" aria-hidden="true">
          EN
        </span>
        <span className="language-name">English</span>
        <span className="language-chevron" aria-hidden="true" />
      </button>
      {open && (
        <Dialog
          id={id}
          title="Language"
          close={() => setOpen(false)}
          className="language-popover"
          style={position}
        >
          <button
            type="button"
            className="language-option"
            aria-pressed="true"
            onClick={() => setOpen(false)}
          >
            <span className="language-code" aria-hidden="true">
              EN
            </span>
            <span>English</span>
            <span className="language-selected" aria-hidden="true">
              ✓
            </span>
          </button>
          <p className="language-note">Interface language: English.</p>
        </Dialog>
      )}
    </>
  );
}
