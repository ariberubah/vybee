import { useState } from 'react';
import type { CatalogEvent } from '../lib/catalog-event';
import { useFeedback } from './SiteLayout';

export function EventActions({ event }: { event: CatalogEvent }) {
  const [saved, setSaved] = useState(false);
  const { notify, showMessage } = useFeedback();
  return (
    <>
      <button
        type="button"
        className="native-icon-button"
        aria-label="Share event"
        onClick={() => {
          const url = `${window.location.origin}/events/${event.slug}`;
          if (navigator.clipboard)
            void navigator.clipboard
              .writeText(url)
              .then(() => notify('Event link copied.'))
              .catch(() => showMessage('Share event', url));
          else showMessage('Share event', url);
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="5" cy="12" r="3" />
          <circle cx="18" cy="5" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8 10 7-4M8 14l7 4" />
        </svg>
      </button>
      <button
        type="button"
        className="native-icon-button"
        aria-label="Save event"
        aria-pressed={saved}
        onClick={() => {
          setSaved((value) => !value);
          notify(saved ? 'Event removed from saved events.' : 'Event saved.');
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill={saved ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M6 3h12v18l-6-4-6 4V3Z" />
        </svg>
      </button>
    </>
  );
}
