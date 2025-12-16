// POM/PlaywrightDocsPage.ts
import { Page, Locator } from '@playwright/test';

export class PlaywrightDocsPage {
  readonly page: Page;
  readonly getStartedLink: Locator;
  readonly searchButton: Locator;
  readonly searchInput: Locator;
  readonly footerCopyright: Locator;
  readonly mainHeading: Locator;
  readonly getStartedMenuButton: Locator;

  constructor(page: Page) {
    this.page = page;
    
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.searchButton = page.locator('button.DocSearch'); 
    this.searchInput = page.locator('input.DocSearch-Input');
    this.footerCopyright = page.locator('footer');
    this.mainHeading = page.locator('h1');
    this.getStartedMenuButton = page.getByRole('button', { name: 'Get started', exact: true });
  }

  async goto() {
    await this.page.goto('https://playwright.dev/');
  }

  // *** UPDATED METHOD ***
  async searchFor(term: string) {
    await this.searchButton.click();
    await this.searchInput.fill(term);
    
    // NEW LINE: Wait for the results (ID: "DocSearch-list") to actually appear!
    await this.page.waitForSelector('#docsearch-list');
    
    // Now that the list is open, it is safe to hit Enter
    await this.page.keyboard.press('Enter');
  }

  async gotoReleaseNotes() {
    await this.page.goto('https://playwright.dev/docs/release-notes');
  }
}