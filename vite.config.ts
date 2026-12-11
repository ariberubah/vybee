import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

function heroPreload() {
  const content = JSON.parse(
    readFileSync(new URL('./src/data/site-content.json', import.meta.url), 'utf8'),
  );
  const events: { slug: string; heroImage?: string; image?: string }[] = JSON.parse(
    readFileSync(new URL('./src/data/events.json', import.meta.url), 'utf8'),
  );
  const heroes = Object.fromEntries(
    events.map((event) => [event.slug, event.heroImage || event.image]),
  );
  const variants = JSON.parse(
    readFileSync(new URL('./src/data/hero-images.json', import.meta.url), 'utf8'),
  );
  const data = JSON.stringify({
    home: content.homeImage,
    about: content.aboutImage,
    events: heroes,
    variants,
  }).replace(/</g, '\\u003c');

  return {
    name: 'route-hero-preload',
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          injectTo: 'head' as const,
          children: `(() => {
          const heroes = ${data};
          const path = window.location.pathname.replace(/\\/$/, '') || '/';
          const event = path.match(/^\\/events\\/([^/]+)$/) || path.match(/^\\/booking\\/([^/]+)\\/(?:sections|seats)$/);
          const href = path === '/' ? heroes.home : path === '/about' ? heroes.about : event && Object.hasOwn(heroes.events, event[1]) ? heroes.events[event[1]] : null;
          if (!href) return;
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'image';
          link.fetchPriority = 'high';
          const variant = heroes.variants[href];
          const mobileHome = path === '/' && window.matchMedia('(max-width: 639px)').matches;
          if (variant) {
            link.imageSrcset = mobileHome ? variant.mobileSrcSet : variant.srcSet;
            link.imageSizes = mobileHome ? '640px' : path === '/' ? '(max-width: 1338px) 1338px, 100vw' : '100vw';
          }
          link.href = href;
          document.head.appendChild(link);
        })();`,
        },
      ];
    },
  };
}

export default defineConfig({
  plugins: [heroPreload(), react(), tailwindcss()],
  server: {
    port: 4173,
    strictPort: true,
    watch: {
      ignored: [
        '**/.ua/**',
        '**/artifacts/**',
        '**/test-results/**',
        '**/docs/**',
        '**/*.fig',
        '**/*.zip',
      ],
    },
  },
  preview: { port: 4173, strictPort: true },
});
