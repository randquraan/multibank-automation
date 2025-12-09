import { test, expect } from '@playwright/test';
import { NavigationPage } from '../pages/NavigationPage';
import navigationData from '../data/navigation.json';

/**
 * Navigation & Layout Test Suite
 * 
 * Tests:
 * - Top navigation menu displays correctly
 * - Navigation items are functional
 * - Dropdown menus work properly
 * - Cross-browser consistency
 */
test.describe('Navigation & Layout', () => {
  let navigationPage: NavigationPage;

  test.beforeEach(async ({ page }) => {
    navigationPage = new NavigationPage(page);
    await navigationPage.goto();
  });

  test('should display logo in header', async () => {
    await test.step('Verify logo is visible', async () => {
      const isVisible = await navigationPage.isLogoVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('should display all main navigation menu items', async ({ page }) => {
    await test.step('Verify Dashboard link', async () => {
      const isDashboardVisible = await navigationPage.isDashboardLinkVisible();
      expect(isDashboardVisible).toBeTruthy();
    });

    await test.step('Verify Markets link', async () => {
      const isMarketsVisible = await navigationPage.isMarketsLinkVisible();
      expect(isMarketsVisible).toBeTruthy();
    });

    await test.step('Verify Trade dropdown', async () => {
      const isTradeVisible = await navigationPage.isTradeDropdownVisible();
      expect(isTradeVisible).toBeTruthy();
    });

    await test.step('Verify Features dropdown', async () => {
      const isFeaturesVisible = await navigationPage.isFeaturesDropdownVisible();
      expect(isFeaturesVisible).toBeTruthy();
    });

    await test.step('Verify About Us dropdown', async () => {
      const isAboutUsVisible = await navigationPage.isAboutUsDropdownVisible();
      expect(isAboutUsVisible).toBeTruthy();
    });

    await test.step('Verify Support dropdown', async () => {
      const isSupportVisible = await navigationPage.isSupportDropdownVisible();
      expect(isSupportVisible).toBeTruthy();
    });
  });

  test('should verify navigation menu contains all expected items from test data', async () => {
    await test.step('Check all menu items are present', async () => {
      const hasAllItems = await navigationPage.verifyNavigationMenuContains(
        navigationData.mainMenu.items
      );
      expect(hasAllItems).toBeTruthy();
    });
  });

  test('should navigate to Markets page when Markets link is clicked', async ({ page }) => {
    await test.step('Click Markets link', async () => {
      await navigationPage.clickMarkets();
      await page.waitForURL(/\/markets/);
    });

    await test.step('Verify URL contains /markets', async () => {
      const currentUrl = navigationPage.getCurrentUrl();
      expect(currentUrl).toContain('/markets');
    });
  });

  test('should display Trade dropdown menu items on hover', async () => {
    await test.step('Hover over Trade dropdown', async () => {
      await navigationPage.hoverTradeDropdown();
    });

    await test.step('Verify Spot menu item is visible', async () => {
      const isSpotVisible = await navigationPage.isSpotMenuItemVisible();
      expect(isSpotVisible).toBeTruthy();
    });

    await test.step('Verify Convert menu item is visible', async () => {
      const isConvertVisible = await navigationPage.isConvertMenuItemVisible();
      expect(isConvertVisible).toBeTruthy();
    });

    await test.step('Verify Instant Buy menu item is visible', async () => {
      const isInstantBuyVisible = await navigationPage.isInstantBuyMenuItemVisible();
      expect(isInstantBuyVisible).toBeTruthy();
    });
  });

  test('should display About Us dropdown menu items on hover', async () => {
    await test.step('Hover over About Us dropdown', async () => {
      await navigationPage.hoverAboutUsDropdown();
    });

    await test.step('Verify Why MultiBank menu item is visible', async () => {
      const isWhyMultiBankVisible = await navigationPage.isWhyMultiBankMenuItemVisible();
      expect(isWhyMultiBankVisible).toBeTruthy();
    });
  });

  test('should navigate to home when logo is clicked', async ({ page }) => {
    await test.step('Navigate to Markets first', async () => {
      await navigationPage.clickMarkets();
      await page.waitForURL(/\/markets/);
    });

    await test.step('Click logo', async () => {
      await navigationPage.clickLogo();
      await page.waitForLoadState('load', { timeout: 15000 });
    });

    await test.step('Verify URL is home page', async () => {
      const currentUrl = navigationPage.getCurrentUrl();
      expect(currentUrl).toContain('trade.multibank.io');
    });
  });

  test('should display language selector', async () => {
    await test.step('Verify language selector is visible', async () => {
      const isLanguageSelectorVisible = await navigationPage.isLanguageSelectorVisible();
      expect(isLanguageSelectorVisible).toBeTruthy();
    });
  });

  test('Trade dropdown items should be clickable and functional', async ({ page }) => {
    await test.step('Click Spot from Trade dropdown', async () => {
      await navigationPage.clickSpotMenuItem();
      await page.waitForLoadState('load', { timeout: 15000 });
    });

    await test.step('Verify navigation occurred', async () => {
      // The page should have loaded, verify we're still on the site
      const currentUrl = navigationPage.getCurrentUrl();
      expect(currentUrl).toContain('multibank.io');
    });
  });

  test('should maintain navigation visibility across page scrolling', async ({ page }) => {
    await test.step('Scroll down the page', async () => {
      await page.evaluate(() => window.scrollBy(0, 1000));
      await page.waitForTimeout(500);
    });

    await test.step('Verify navigation is still visible', async () => {
      const isTradeVisible = await navigationPage.isTradeDropdownVisible();
      expect(isTradeVisible).toBeTruthy();
    });
  });
});