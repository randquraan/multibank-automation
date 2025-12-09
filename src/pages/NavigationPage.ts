import { Page, Locator } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

/**
 * NavigationPage - Page Object Model for Navigation Menu
 * 
 * Handles all navigation-related interactions:
 * - Top navigation menu
 * - Dropdown menus
 * - Menu item clicks
 * - Navigation verification
 */
export class NavigationPage extends BasePage {
  // Main Navigation Elements
  private readonly logo: Locator;
  private readonly dashboardLink: Locator;
  private readonly marketsLink: Locator;
  private readonly tradeDropdown: Locator;
  private readonly featuresDropdown: Locator;
  private readonly aboutUsDropdown: Locator;
  private readonly supportDropdown: Locator;
  private readonly languageSelector: Locator;
  
  // Trade Dropdown Items
  private readonly spotMenuItem: Locator;
  private readonly convertMenuItem: Locator;
  private readonly instantBuyMenuItem: Locator;
  
  // Features Dropdown Items
  private readonly featuresMenuItems: Locator;
  
  // About Us Dropdown Items
  private readonly whyMultiBankMenuItem: Locator;
  private readonly aboutUsMenuItems: Locator;
  
  // Support Dropdown Items
  private readonly supportMenuItems: Locator;

  constructor(page: Page) {
    super(page);
    
    // Main Navigation - using more flexible selectors
    this.logo = page.locator('img[alt*="MultiBank"], img[alt*="mb-logo"], img[alt*="logo"]').first();
    this.dashboardLink = page.locator('a[href="/"], a:has-text("Dashboard"), nav a:has-text("Dashboard")').first();
    this.marketsLink = page.locator('a[href*="/markets"], a:has-text("Markets"), nav a:has-text("Markets")').first();
    this.tradeDropdown = page.locator('button:has-text("Trade"), a:has-text("Trade"), nav *:has-text("Trade")').first();
    this.featuresDropdown = page.locator('button:has-text("Features"), a:has-text("Features"), nav *:has-text("Features")').first();
    this.aboutUsDropdown = page.locator('button:has-text("About Us"), a:has-text("About Us"), nav *:has-text("About Us")').first();
    this.supportDropdown = page.locator('button:has-text("Support"), a:has-text("Support"), nav *:has-text("Support")').first();
    this.languageSelector = page.locator('button:has-text("EN"), select, [role="button"]:has-text("EN")').first();
    
    // Trade Dropdown - more flexible selectors
    this.spotMenuItem = page.locator('a:has-text("Spot"), button:has-text("Spot"), [role="menuitem"]:has-text("Spot")');
    this.convertMenuItem = page.locator('a:has-text("Convert"), button:has-text("Convert"), [role="menuitem"]:has-text("Convert")');
    this.instantBuyMenuItem = page.locator('a:has-text("Instant Buy"), button:has-text("Instant Buy"), [role="menuitem"]:has-text("Instant Buy")');
    
    // Features Dropdown
    this.featuresMenuItems = page.locator('[role="menu"] >> text=/Features|Trading|Tools/i');
    
    // About Us Dropdown
    this.whyMultiBankMenuItem = page.locator('a:has-text("Why MultiBank"), a:has-text("Why Multi"), [role="menuitem"]:has-text("Why MultiBank")');
    this.aboutUsMenuItems = page.locator('[role="menu"] >> text=/About|Why|Company/i');
    
    // Support Dropdown
    this.supportMenuItems = page.locator('[role="menu"] >> text=/Support|Help|Contact/i');
  }

  
  async goto(): Promise<void> {
    await this.navigateTo('/');
  }

  // ==================== Logo ====================
  
  
  async isLogoVisible(): Promise<boolean> {
    return await this.isVisible(this.logo);
  }

  async clickLogo(): Promise<void> {
    await this.safeClick(this.logo);
  }

  // ==================== Main Navigation Items ====================

  async isDashboardLinkVisible(): Promise<boolean> {
    return await this.isVisible(this.dashboardLink);
  }


  async clickDashboard(): Promise<void> {
    await this.safeClick(this.dashboardLink);
  }

  async isMarketsLinkVisible(): Promise<boolean> {
    return await this.isVisible(this.marketsLink);
  }

 
  async clickMarkets(): Promise<void> {
    await this.safeClick(this.marketsLink);
  }

  
  async isTradeDropdownVisible(): Promise<boolean> {
    return await this.isVisible(this.tradeDropdown);
  }

  
  async isFeaturesDropdownVisible(): Promise<boolean> {
    return await this.isVisible(this.featuresDropdown);
  }
  async isAboutUsDropdownVisible(): Promise<boolean> {
    return await this.isVisible(this.aboutUsDropdown);
  }

  async isSupportDropdownVisible(): Promise<boolean> {
    return await this.isVisible(this.supportDropdown);
  }

  async isLanguageSelectorVisible(): Promise<boolean> {
    return await this.isVisible(this.languageSelector);
  }

  // ==================== Trade Dropdown ====================
  
  
  async hoverTradeDropdown(): Promise<void> {
    await this.hover(this.tradeDropdown);
    await this.wait(500); // Small wait for dropdown animation
  }


  async clickTradeDropdown(): Promise<void> {
    await this.safeClick(this.tradeDropdown);
    await this.wait(500);
  }

  
  async isSpotMenuItemVisible(): Promise<boolean> {
    await this.hoverTradeDropdown();
    return await this.isVisible(this.spotMenuItem);
  }

 
  async clickSpotMenuItem(): Promise<void> {
    await this.hoverTradeDropdown();
    await this.safeClick(this.spotMenuItem);
  }

  async isConvertMenuItemVisible(): Promise<boolean> {
    await this.hoverTradeDropdown();
    return await this.isVisible(this.convertMenuItem);
  }


  async clickConvertMenuItem(): Promise<void> {
    await this.hoverTradeDropdown();
    await this.safeClick(this.convertMenuItem);
  }

 
  async isInstantBuyMenuItemVisible(): Promise<boolean> {
    await this.hoverTradeDropdown();
    return await this.isVisible(this.instantBuyMenuItem);
  }

  async clickInstantBuyMenuItem(): Promise<void> {
    await this.hoverTradeDropdown();
    await this.safeClick(this.instantBuyMenuItem);
  }

  // ==================== Features Dropdown ====================

  async hoverFeaturesDropdown(): Promise<void> {
    await this.hover(this.featuresDropdown);
    await this.wait(500);
  }


  async clickFeaturesDropdown(): Promise<void> {
    await this.safeClick(this.featuresDropdown);
    await this.wait(500);
  }

  // ==================== About Us Dropdown ====================
  

  async hoverAboutUsDropdown(): Promise<void> {
    await this.hover(this.aboutUsDropdown);
    await this.wait(500);
  }

  async clickAboutUsDropdown(): Promise<void> {
    await this.safeClick(this.aboutUsDropdown);
    await this.wait(500);
  }

  async isWhyMultiBankMenuItemVisible(): Promise<boolean> {
    await this.hoverAboutUsDropdown();
    return await this.isVisible(this.whyMultiBankMenuItem);
  }

  
  async clickWhyMultiBankMenuItem(): Promise<void> {
    await this.hoverAboutUsDropdown();
    await this.safeClick(this.whyMultiBankMenuItem);
  }

  // ==================== Support Dropdown ====================
  
 
  async hoverSupportDropdown(): Promise<void> {
    await this.hover(this.supportDropdown);
    await this.wait(500);
  }

  
  async clickSupportDropdown(): Promise<void> {
    await this.safeClick(this.supportDropdown);
    await this.wait(500);
  }

  // ==================== Navigation Verification ====================
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async verifyAllMainMenuItemsVisible(expectedItems: string[]): Promise<boolean> {
    const checks = await Promise.all([
      this.isDashboardLinkVisible(),
      this.isMarketsLinkVisible(),
      this.isTradeDropdownVisible(),
      this.isFeaturesDropdownVisible(),
      this.isAboutUsDropdownVisible(),
      this.isSupportDropdownVisible()
    ]);
    
    return checks.every(check => check === true);
  }


  async getAllNavigationMenuText(): Promise<string[]> {
    const menuItems = this.page.locator('nav a, nav button').filter({ hasText: /Dashboard|Markets|Trade|Features|About Us|Support/ });
    return await this.getAllTexts(menuItems);
  }


  async verifyNavigationMenuContains(expectedItems: string[]): Promise<boolean> {
    const menuTexts = await this.getAllNavigationMenuText();
    return expectedItems.every(item => 
      menuTexts.some(text => text.includes(item))
    );
  }
}