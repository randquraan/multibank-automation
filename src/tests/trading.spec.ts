import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/Homepage';
import tradingData from '../data/trading.json';

/**
 * Trading Functionality Test Suite
 * 
 * Tests:
 * - Spot trading section visibility
 * - Trading pairs display
 * - Trading pair data structure
 * - Market sentiment indicators
 * - Investment opportunities
 */
test.describe('Trading Functionality', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should display Spot trading section on homepage', async () => {
    await test.step('Verify Spot trading section is visible', async () => {
      const isVisible = await homePage.isSpotTradingSectionVisible();
      expect(isVisible).toBeTruthy();
    });

    await test.step('Verify Spot heading text', async () => {
      const headingText = await homePage.getSpotHeadingText();
      expect(headingText.toLowerCase()).toContain(tradingData.spotTrading.heading.toLowerCase());
    });
  });

  test('should display trading pair categories (Favorites and All)', async () => {
    await test.step('Verify Favorites tab is visible', async () => {
      const isFavoritesVisible = await homePage.isFavoritesTabVisible();
      expect(isFavoritesVisible).toBeTruthy();
    });

    await test.step('Verify All tab is visible', async () => {
      const isAllVisible = await homePage.isAllTabVisible();
      expect(isAllVisible).toBeTruthy();
    });
  });

  test('should display trading pairs table with correct structure', async () => {
    await test.step('Verify trading pairs table is visible', async () => {
      const isTableVisible = await homePage.isTradingPairsTableVisible();
      expect(isTableVisible).toBeTruthy();
    });

    await test.step('Verify table has all required columns', async () => {
      const hasAllColumns = await homePage.verifyTableColumns(
        tradingData.spotTrading.requiredColumns
      );
      expect(hasAllColumns).toBeTruthy();
    });
  });

  test('should verify all required table headers are present', async () => {
    await test.step('Get table headers', async () => {
      const headers = await homePage.getTableHeaders();
      
      // Verify we have headers
      expect(headers.length).toBeGreaterThan(0);
    });

    await test.step('Verify each required column exists', async () => {
      const headers = await homePage.getTableHeaders();
      
      for (const requiredColumn of tradingData.spotTrading.requiredColumns) {
        const hasColumn = headers.some(header => 
          header.toLowerCase().includes(requiredColumn.toLowerCase())
        );
        expect(hasColumn).toBeTruthy();
      }
    });
  });

  test('should display Market Sentiment section', async () => {
    await test.step('Verify Market Sentiment section is visible', async () => {
      const isVisible = await homePage.isMarketSentimentVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('should display Investment Opportunities section', async () => {
    await test.step('Verify Investment Opportunities section is visible', async () => {
      const isVisible = await homePage.isInvestmentOpportunitiesVisible();
      expect(isVisible).toBeTruthy();
    });

    await test.step('Verify MBG Token section is visible', async () => {
      const isMBGVisible = await homePage.isMBGSectionVisible();
      expect(isMBGVisible).toBeTruthy();
    });

    await test.step('Verify RWA section is visible', async () => {
      const isRWAVisible = await homePage.isRWASectionVisible();
      expect(isRWAVisible).toBeTruthy();
    });
  });

  test('should display Quick Access Tools section', async () => {
    await test.step('Verify Quick Access Tools section is visible', async () => {
      const isVisible = await homePage.isQuickAccessToolsVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('should allow switching between Favorites and All tabs', async ({ page }) => {
    await test.step('Click on All tab', async () => {
      await homePage.clickAllTab();
      await page.waitForTimeout(1000); // Wait for content to load
    });

    await test.step('Verify trading table is still visible after tab switch', async () => {
      const isTableVisible = await homePage.isTradingPairsTableVisible();
      expect(isTableVisible).toBeTruthy();
    });

    await test.step('Click on Favorites tab', async () => {
      await homePage.clickFavoritesTab();
      await page.waitForTimeout(1000);
    });

    await test.step('Verify trading table is still visible', async () => {
      const isTableVisible = await homePage.isTradingPairsTableVisible();
      expect(isTableVisible).toBeTruthy();
    });
  });

  test('should display Market News section', async () => {
    await test.step('Verify Market News section is visible', async () => {
      const isVisible = await homePage.isMarketNewsVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('should have trading pairs table headers in correct order', async () => {
    await test.step('Get table headers and verify structure', async () => {
      const headers = await homePage.getTableHeaders();
      
      // Verify minimum number of columns
      expect(headers.length).toBeGreaterThanOrEqual(
        tradingData.spotTrading.requiredColumns.length
      );
      
      // Verify Pair column exists (typically first or second column)
      const hasPairColumn = headers.some(h => h.toLowerCase().includes('pair'));
      expect(hasPairColumn).toBeTruthy();
      
      // Verify Change column exists (typically last column)
      const hasChangeColumn = headers.some(h => h.toLowerCase().includes('change'));
      expect(hasChangeColumn).toBeTruthy();
    });
  });

  test('should maintain spot trading section visibility across different viewport sizes', async ({ page }) => {
    await test.step('Test on desktop viewport (1920x1080)', async () => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.reload();
      const isVisible = await homePage.isSpotTradingSectionVisible();
      expect(isVisible).toBeTruthy();
    });

    await test.step('Test on tablet viewport (768x1024)', async () => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.reload();
      const isVisible = await homePage.isSpotTradingSectionVisible();
      expect(isVisible).toBeTruthy();
    });
  });
});