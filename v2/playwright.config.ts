import { defineConfig, devices } from '@playwright/test';

// Las pruebas corren sobre el build servido: es donde la CSP está activa.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  reporter: process.env['CI'] ? 'github' : 'list',
  use: { baseURL: 'http://localhost:4500' },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    { name: 'movil', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'pnpm build && pnpm preview --port 4500',
    url: 'http://localhost:4500',
    timeout: 120_000,
    reuseExistingServer: false,
  },
});
