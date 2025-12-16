import { test, expect } from '@playwright/test';
import { PlaywrightDocsPage } from '../POM/PlaywrightDocsPage';

test.describe('Target 1: Playwright Documentation Site', () => {

  test('H1 Assertion Test', async ({ page }) => {
    // 1. Create a new instance of our Page Object
    const playwrightPage = new PlaywrightDocsPage(page);
    
    // 2. Navigate to the site
    await playwrightPage.goto();
    
    // 3. Check the H1 text
    await expect(playwrightPage.mainHeading).toBeVisible();
    await expect(playwrightPage.mainHeading).toContainText('Playwright');
  });

  test('Search Navigation Test', async ({ page }) => {
    const playwrightPage = new PlaywrightDocsPage(page);
    await playwrightPage.goto();

    // Perform the search using our helper method
    await playwrightPage.searchFor('locators');

    // Validate the URL changed
    await expect(page).toHaveURL(/.*locators/);
  });
});