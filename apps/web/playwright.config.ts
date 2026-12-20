import { defineConfig, devices } from '@playwright/test';

// El E2E corre contra el Worker real en local (wrangler dev), con la SPA ya compilada y D1 local.
export default defineConfig({
  testDir: './e2e',
  retries: 1,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:8787', trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm build && pnpm --filter @berry/worker dev',
    url: 'http://localhost:8787/api/v1/health',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
