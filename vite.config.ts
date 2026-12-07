import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
