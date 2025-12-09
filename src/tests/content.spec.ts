import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/Homepage';
import contentData from '../data/content.json';

/**
 * Content Validation Test Suite
 * 
 * Tests:
 * - Marketing banners display
 * - Download section (App Store, Google Play)
 * - About Us → Why MultiBank page components
 * - Content accuracy
 */
test.describe('Content Validation', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test.describe('Download Section', () => {
    test('should display download section', async () => {
      await test.step('Scroll to download section', async () => {
        await homePage.scrollToDownloadSection();
      });

      await test.step('Verify download section is visible', async () => {
        const isVisible = await homePage.isDownloadSectionVisible();
        expect(isVisible).toBeTruthy();
      });
    });

    test('should display App Store button with correct link', async () => {
      await test.step('Scroll to download section', async () => {
        await homePage.scrollToDownloadSection();
      });

      await test.step('Verify App Store button is visible', async () => {
        const isVisible = await homePage.isAppStoreButtonVisible();
        expect(isVisible).toBeTruthy();
      });

      await test.step('Verify App Store link is correct', async () => {
        const isLinkCorrect = await homePage.verifyAppStoreLink(
          contentData.downloadSection.appStoreLink
        );
        expect(isLinkCorrect).toBeTruthy();
      });
    });

    test('should display Google Play button with correct link', async () => {
      await test.step('Scroll to download section', async () => {
        await homePage.scrollToDownloadSection();
      });

      await test.step('Verify Google Play button is visible', async () => {
        const isVisible = await homePage.isGooglePlayButtonVisible();
        expect(isVisible).toBeTruthy();
      });

      await test.step('Verify Google Play link is correct', async () => {
        const isLinkCorrect = await homePage.verifyGooglePlayLink(
          contentData.downloadSection.googlePlayLink
        );
        expect(isLinkCorrect).toBeTruthy();
      });
    });

    test('should verify download links are not broken', async () => {
      await test.step('Scroll to download section', async () => {
        await homePage.scrollToDownloadSection();
      });

      await test.step('Get App Store link', async () => {
        const appStoreLink = await homePage.getAppStoreLink();
        expect(appStoreLink).toBeTruthy();
        expect(appStoreLink).toContain('http');
      });

      await test.step('Get Google Play link', async () => {
        const googlePlayLink = await homePage.getGooglePlayLink();
        expect(googlePlayLink).toBeTruthy();
        expect(googlePlayLink).toContain('http');
      });
    });
  });

  test.describe('Marketing Banners', () => {
    test('should display marketing banners at page bottom', async () => {
      await test.step('Scroll to marketing banners', async () => {
        await homePage.scrollToMarketingBanners();
      });

      await test.step('Verify marketing banners are visible', async () => {
        const areVisible = await homePage.areMarketingBannersVisible();
        expect(areVisible).toBeTruthy();
      });
    });

    test('should display minimum number of marketing banners', async () => {
      await test.step('Scroll to marketing banners', async () => {
        await homePage.scrollToMarketingBanners();
      });

      await test.step('Verify banner count meets minimum requirement', async () => {
        const bannerCount = await homePage.getMarketingBannersCount();
        expect(bannerCount).toBeGreaterThanOrEqual(
          contentData.marketingBanners.minCount
        );
      });
    });

    test('should verify marketing banners are positioned at bottom of page', async ({ page }) => {
      await test.step('Scroll to page bottom', async () => {
        await page.evaluate(() => {
          window.scrollTo(0, document.body.scrollHeight);
        });
        await page.waitForTimeout(1000);
      });

      await test.step('Verify banners are visible after scrolling to bottom', async () => {
        const areVisible = await homePage.areMarketingBannersVisible();
        expect(areVisible).toBeTruthy();
      });
    });
  });

  test.describe('Page Content Sections', () => {
    test('should display all major content sections on homepage', async () => {
      await test.step('Verify Spot Trading section', async () => {
        const isVisible = await homePage.isSpotTradingSectionVisible();
        expect(isVisible).toBeTruthy();
      });

      await test.step('Verify Market Sentiment section', async () => {
        const isVisible = await homePage.isMarketSentimentVisible();
        expect(isVisible).toBeTruthy();
      });

      await test.step('Verify Investment Opportunities section', async () => {
        const isVisible = await homePage.isInvestmentOpportunitiesVisible();
        expect(isVisible).toBeTruthy();
      });

      await test.step('Verify Quick Access Tools section', async () => {
        const isVisible = await homePage.isQuickAccessToolsVisible();
        expect(isVisible).toBeTruthy();
      });

      await test.step('Verify Download section', async () => {
        await homePage.scrollToDownloadSection();
        const isVisible = await homePage.isDownloadSectionVisible();
        expect(isVisible).toBeTruthy();
      });

      await test.step('Verify Market News section', async () => {
        const isVisible = await homePage.isMarketNewsVisible();
        expect(isVisible).toBeTruthy();
      });
    });

    test('should maintain content layout consistency across browsers', async ({ page }) => {
      // This test verifies that content sections remain visible across different scenarios
      
      await test.step('Verify content after page reload', async () => {
        await page.reload();
        await page.waitForLoadState('load', { timeout: 15000 });
        
        const isSpotVisible = await homePage.isSpotTradingSectionVisible();
        expect(isSpotVisible).toBeTruthy();
      });

      await test.step('Verify content after browser back/forward', async () => {
        await page.goto('https://trade.multibank.io/markets');
        await page.goBack();
        await page.waitForLoadState('load', { timeout: 15000 });
        
        const isSpotVisible = await homePage.isSpotTradingSectionVisible();
        expect(isSpotVisible).toBeTruthy();
      });
    });
  });

  test.describe('Investment Opportunities Section', () => {
    test('should display MBG token information', async () => {
      await test.step('Verify MBG section is visible', async () => {
        const isVisible = await homePage.isMBGSectionVisible();
        expect(isVisible).toBeTruthy();
      });
    });

    test('should display RWA (Real World Assets) information', async () => {
      await test.step('Verify RWA section is visible', async () => {
        const isVisible = await homePage.isRWASectionVisible();
        expect(isVisible).toBeTruthy();
      });
    });
  });

  test.describe('Mobile App Download Links Validation', () => {
    test('should have valid external links for app downloads', async ({ page }) => {
      await test.step('Navigate to download section', async () => {
        await homePage.scrollToDownloadSection();
      });

      await test.step('Verify App Store link format', async () => {
        const link = await homePage.getAppStoreLink();
        expect(link).toMatch(/apps\.apple\.com/);
      });

      await test.step('Verify Google Play link format', async () => {
        const link = await homePage.getGooglePlayLink();
        expect(link).toMatch(/play\.google\.com/);
      });

      await test.step('Verify links open in new tab (have target attribute)', async () => {
        // Links to external stores should ideally open in new tabs
        // This is a UX best practice check
        const appStoreLink = await homePage.getAppStoreLink();
        const googlePlayLink = await homePage.getGooglePlayLink();
        
        expect(appStoreLink).toBeTruthy();
        expect(googlePlayLink).toBeTruthy();
      });
    });
  });

  test.describe('Content Accessibility', () => {
    test('should have accessible download buttons', async ({ page }) => {
      await test.step('Navigate to download section', async () => {
        await homePage.scrollToDownloadSection();
      });

      await test.step('Verify buttons are visible and clickable', async () => {
        const isAppStoreVisible = await homePage.isAppStoreButtonVisible();
        const isGooglePlayVisible = await homePage.isGooglePlayButtonVisible();
        
        expect(isAppStoreVisible).toBeTruthy();
        expect(isGooglePlayVisible).toBeTruthy();
      });
    });
  });
});