import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // En desarrollo, la API la atiende `wrangler dev` (pnpm --filter @berry/worker dev).
  server: { proxy: { '/api': 'http://localhost:8787' } },
});
