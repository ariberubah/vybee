import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';
import { m, useReducedMotion } from 'framer-motion';

/** Native modal focus containment with Escape dismissal and focus restoration. */
interface DialogProps {
  title: string;
  children: ReactNode;
  close: () => void;
  id?: string;
  className?: string;
  style?: CSSProperties;
  showClose?: boolean;
  returnFocus?: HTMLElement | null;
}

export function Dialog({
  title,
  children,
  close,
  id,
  className = 'local-dialog',
  style,
  showClose = true,
  returnFocus,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current;
    const previous = returnFocus || (document.activeElement as HTMLElement | null);
    dialog?.showModal();
    return () => {
      dialog?.close();
      requestAnimationFrame(() => {
        if (document.querySelector('dialog[open]')) return;
        if (
          previous?.isConnected &&
          previous.getClientRects().length &&
          !previous.closest('[inert]')
        ) {
          previous.focus({ preventScroll: true });
          return;
        }
        const fallback = [
          ...document.querySelectorAll<HTMLElement>(
            'button[aria-label="Open navigation"], button[aria-pressed="true"], a[aria-current="page"], #page-content',
          ),
        ].find((element) => element.getClientRects().length && !element.closest('[inert]'));
        fallback?.focus({ preventScroll: true });
      });
    };
  }, []);
  return (
    <m.dialog
      ref={ref}
      id={id}
      className={className}
      data-motion="dialog"
      style={style}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.16 }}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const controls = [
          ...event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex="0"]',
          ),
        ].filter((element) => element.getClientRects().length);
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          close();
      }}
    >
      <div className="dialog-heading">
        <h2 id={titleId}>{title}</h2>
        {showClose && (
          <button type="button" className="dialog-close" onClick={close} aria-label="Close dialog">
            ×
          </button>
        )}
      </div>
      {children}
    </m.dialog>
  );
}
