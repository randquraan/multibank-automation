import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage - Page Object Model for MultiBank.io Home Page
 * 
 * Encapsulates all interactions with the home page including:
 * - Spot trading section
 * - Market sentiment
 * - Investment opportunities
 * - Download section
 * - Marketing banners
 */
export class HomePage extends BasePage {
  private readonly spotTradingSection: Locator;
  private readonly marketSentimentSection: Locator;
  private readonly investmentOpportunitiesSection: Locator;
  private readonly quickAccessToolsSection: Locator;
  private readonly downloadSection: Locator;
  private readonly marketNewsSection: Locator;
  
  private readonly spotHeading: Locator;
  private readonly favoritesTab: Locator;
  private readonly allTab: Locator;
  private readonly tradingPairsTable: Locator;
  private readonly tableHeaders: Locator;
  
  private readonly appStoreLink: Locator;
  private readonly googlePlayLink: Locator;
  private readonly downloadHeading: Locator;
  
  private readonly marketingBanners: Locator;
  
  private readonly mbgSection: Locator;
  private readonly rwaSection: Locator;
  
  constructor(page: Page) {
    super(page);
    
    this.spotTradingSection = page.locator('text=Spot').first();
    this.marketSentimentSection = page.locator('text=Market Sentiment');
    this.investmentOpportunitiesSection = page.locator('text=Investment Opportunities');
    this.quickAccessToolsSection = page.locator('text=Quick Access Tools');
    this.downloadSection = page.locator('text=Trade on the Go');
    this.marketNewsSection = page.locator('text=Market News');
    
    this.spotHeading = page.locator('h1:has-text("Spot"), h2:has-text("Spot"), h3:has-text("Spot")').first();
    this.favoritesTab = page.locator('button:has-text("Favorites"), a:has-text("Favorites"), [role="tab"]:has-text("Favorites")').first();
    this.allTab = page.locator('button:has-text("All"), a:has-text("All"), [role="tab"]:has-text("All")').first();
    this.tradingPairsTable = page.locator('table, [role="table"], .trading-pairs-table, [class*="table"]').first();
    this.tableHeaders = page.locator('table th, [role="columnheader"], thead th, [class*="header"]');
    
    this.appStoreLink = page.locator('a[href*="apps.apple.com"]');
    this.googlePlayLink = page.locator('a[href*="play.google.com"]');
    this.downloadHeading = page.locator('text=Trade on the Go');
    
    this.marketingBanners = page.locator('img[alt="Banner image"]');
    
    this.mbgSection = page.locator('text=/Backed by.*Real Assets/i, text=/.*29B.*Real Assets/i').first();
    this.rwaSection = page.locator('text=/Invest in.*tokenized.*Real World Assets/i, text=/.*RWA.*/i, text=/Real World Assets/i').first();
  }

 
  async goto(): Promise<void> {
    await this.navigateTo('/');
  }

  // ==================== Spot Trading Section ====================
  

  async isSpotTradingSectionVisible(): Promise<boolean> {
    return await this.isVisible(this.spotTradingSection);
  }

  
  async getSpotHeadingText(): Promise<string> {
    return await this.getText(this.spotHeading);
  }

  
  async isFavoritesTabVisible(): Promise<boolean> {
    return await this.isVisible(this.favoritesTab);
  }

  
  async isAllTabVisible(): Promise<boolean> {
    return await this.isVisible(this.allTab);
  }

  async clickFavoritesTab(): Promise<void> {
    await this.safeClick(this.favoritesTab);
  }

  async clickAllTab(): Promise<void> {
    await this.safeClick(this.allTab);
  }


  async getTableHeaders(): Promise<string[]> {
    return await this.getAllTexts(this.tableHeaders);
  }

  
  async isTradingPairsTableVisible(): Promise<boolean> {
    return await this.isVisible(this.tradingPairsTable);
  }

  async verifyTableColumns(expectedColumns: string[]): Promise<boolean> {
    const actualHeaders = await this.getTableHeaders();
    return expectedColumns.every(col => 
      actualHeaders.some(header => header.includes(col))
    );
  }

  // ==================== Market Sentiment Section ====================
  
  
  async isMarketSentimentVisible(): Promise<boolean> {
    return await this.isVisible(this.marketSentimentSection);
  }

  // ==================== Investment Opportunities Section ====================
  
 
  async isInvestmentOpportunitiesVisible(): Promise<boolean> {
    return await this.isVisible(this.investmentOpportunitiesSection);
  }


  async isMBGSectionVisible(): Promise<boolean> {
    return await this.isVisible(this.mbgSection);
  }

 
  async isRWASectionVisible(): Promise<boolean> {
    return await this.isVisible(this.rwaSection);
  }

  // ==================== Quick Access Tools Section ====================
 
  async isQuickAccessToolsVisible(): Promise<boolean> {
    return await this.isVisible(this.quickAccessToolsSection);
  }

  // ==================== Download Section ====================

  async isDownloadSectionVisible(): Promise<boolean> {
    return await this.isVisible(this.downloadSection);
  }

 
  async getAppStoreLink(): Promise<string | null> {
    return await this.getAttribute(this.appStoreLink, 'href');
  }

  
  async getGooglePlayLink(): Promise<string | null> {
    return await this.getAttribute(this.googlePlayLink, 'href');
  }

  
  async verifyAppStoreLink(expectedDomain: string): Promise<boolean> {
    const link = await this.getAppStoreLink();
    return link !== null && link.includes(expectedDomain);
  }

  
  async verifyGooglePlayLink(expectedDomain: string): Promise<boolean> {
    const link = await this.getGooglePlayLink();
    return link !== null && link.includes(expectedDomain);
  }

  
  async isAppStoreButtonVisible(): Promise<boolean> {
    return await this.isVisible(this.appStoreLink);
  }

  async isGooglePlayButtonVisible(): Promise<boolean> {
    return await this.isVisible(this.googlePlayLink);
  }

  // ==================== Marketing Banners Section ====================
 
  async getMarketingBannersCount(): Promise<number> {
    return await this.getElementCount(this.marketingBanners);
  }

  async areMarketingBannersVisible(): Promise<boolean> {
    const count = await this.getMarketingBannersCount();
    return count > 0;
  }

  async scrollToMarketingBanners(): Promise<void> {
    await this.scrollIntoView(this.marketingBanners.first());
  }

  // ==================== Market News Section ====================
  

  async isMarketNewsVisible(): Promise<boolean> {
    return await this.isVisible(this.marketNewsSection);
  }

  async scrollToDownloadSection(): Promise<void> {
    await this.scrollIntoView(this.downloadSection);
  }
}