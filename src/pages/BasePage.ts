import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;
  protected readonly baseURL: string;

  constructor(page: Page) {
    this.page = page;
    this.baseURL = 'https://trade.multibank.io';
  }

  /**
   * Navigate to a specific path
   * @param path - URL path relative to base URL
   */
  async navigateTo(path: string = '/'): Promise<void> {
    await this.page.goto(`${this.baseURL}${path}`);
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    try {
      await this.page.waitForLoadState('load', { timeout: 15000 });
    } catch (error) {
      await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 });
    }
  }

  /**
   * Wait for a specific element to be visible
   * @param locator - Playwright locator
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElement(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Safe click with automatic waiting
   * @param locator - Element to click
   */
  async safeClick(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  /**
   * Get text content of an element
   * @param locator - Element locator
   * @returns Text content or empty string
   */
  async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent()) || '';
  }

  /**
   * Get all text contents from multiple elements
   * @param locator - Elements locator
   * @returns Array of text contents
   */
  async getAllTexts(locator: Locator): Promise<string[]> {
    await locator.first().waitFor({ state: 'visible' });
    return await locator.allTextContents();
  }

  /**
   * Check if element is visible
   * @param locator - Element locator
   * @returns Boolean indicating visibility
   */
  async isVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Scroll element into view
   * @param locator - Element to scroll to
   */
  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Hover over an element
   * @param locator - Element to hover
   */
  async hover(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.hover();
  }

  /**
   * Get current page URL
   * @returns Current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Get page title
   * @returns Page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Take screenshot
   * @param name - Screenshot filename
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `screenshots/${name}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for specific time (use sparingly, prefer auto-waiting)
   * @param ms - Milliseconds to wait
   */
  async wait(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Check if element contains specific text
   * @param locator - Element locator
   * @param expectedText - Expected text content
   * @returns Boolean indicating if text is present
   */
  async containsText(locator: Locator, expectedText: string): Promise<boolean> {
    const text = await this.getText(locator);
    return text.includes(expectedText);
  }

  /**
   * Get element attribute value
   * @param locator - Element locator
   * @param attribute - Attribute name
   * @returns Attribute value or null
   */
  async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
    await locator.waitFor({ state: 'visible' });
    return await locator.getAttribute(attribute);
  }

  /**
   * Check if element is enabled
   * @param locator - Element locator
   * @returns Boolean indicating if element is enabled
   */
  async isEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  /**
   * Get count of elements matching locator
   * @param locator - Elements locator
   * @returns Count of matching elements
   */
  async getElementCount(locator: Locator): Promise<number> {
    return await locator.count();
  }
}