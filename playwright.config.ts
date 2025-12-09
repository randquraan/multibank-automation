import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration
 * 
 * This configuration enables:
 * - Cross-browser testing (Chromium, Firefox, WebKit)
 * - Parallel execution for faster runs
 * - Automatic retries for flaky tests
 * - Rich HTML reporting with screenshots and traces
 * - Smart waiting strategies (no fixed sleeps)
 */
export default defineConfig({
  // Test directory
  testDir: './src/tests',
  
  // Maximum time one test can run for
  timeout: 30 * 1000,
  
  // Test execution settings
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // retries: process.env.CI ? 2 : 1,
  // workers: process.env.CI ? 2 : 4,
  
  // Reporter configuration
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['list'],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  
  // Shared settings for all projects
  use: {
    // Base URL
    baseURL: 'https://trade.multibank.io',
    
    // Browser context options
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    
    // Network settings
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000,
    
    // Viewport
    viewport: { width: 1920, height: 1080 },
    
    // Emulate user preferences
    locale: 'en-US',
    timezoneId: 'America/New_York',
    
    // Accept downloads
    acceptDownloads: false,
    
    // Ignore HTTPS errors (if needed for dev/staging)
    ignoreHTTPSErrors: false,
  },

  // Configure projects for major browsers
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Additional Chrome-specific settings
        launchOptions: {
          args: ['--start-maximized']
        }
      },
    },

    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        // Firefox-specific settings
        launchOptions: {
          firefoxUserPrefs: {
            'browser.cache.disk.enable': false,
            'browser.cache.memory.enable': false,
          }
        }
      },
    },

    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        // Safari/WebKit specific settings
      },
    },

    // Uncomment to test on mobile viewports
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 13'] },
    // },
  ],

  // Web server configuration (if you need to start a local server)
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120 * 1000,
  // },

  // Output directory for test artifacts
  outputDir: 'test-results/',
  
  // Global setup/teardown
  // globalSetup: require.resolve('./src/utils/global-setup'),
  // globalTeardown: require.resolve('./src/utils/global-teardown'),
});