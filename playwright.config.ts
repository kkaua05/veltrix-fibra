import { defineConfig, devices } from '@playwright/test'

/**
 * Uses the locally installed Microsoft Edge by default (no browser download).
 * Override with PW_CHANNEL=chrome, or PW_CHANNEL=chromium after `npx playwright install chromium`.
 */
const channel = process.env.PW_CHANNEL ?? 'msedge'
const PORT = 4173

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // CI runners are slower than a developer machine (animated transitions included).
  timeout: process.env.CI ? 60_000 : 30_000,
  expect: { timeout: process.env.CI ? 10_000 : 5_000 },
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'unit', testMatch: /.*\.unit\.spec\.ts/ },
    {
      name: 'desktop',
      testIgnore: /.*\.unit\.spec\.ts/,
      use: { ...devices['Desktop Edge'], channel, viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'mobile',
      testIgnore: /.*\.unit\.spec\.ts/,
      use: { ...devices['Pixel 7'], channel },
    },
  ],
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
