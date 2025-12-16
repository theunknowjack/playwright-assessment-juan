import { test, expect } from '@playwright/test';
import { LoginPage } from '../POM/LoginPage';

test.describe('Target 2: Authentication Testing', () => {
  test.describe.configure({ mode: 'serial' });

test('PW-AUTH-01: Login through UI', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('testuser', 'testpass');
    
    // 1. Wait for the redirect (Login success)
    await expect(page).not.toHaveURL('http://localhost:3000/');

    // *** THE FIX ***
    // instead of looking for a specific token name, we just wait for 
    // the network to go quiet. This ensures the app is done saving data.
    await page.waitForLoadState('networkidle'); 
    
    // NOW save the state
    await page.context().storageState({ path: 'auth.json' });
  });

  test('PW-AUTH-02: Attempt to login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrongUser', 'wrongPass');
    
    // Using the text locator (Robust method)
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Invalid credentials');
  });

  test('PW-AUTH-03: Login with Auth Token', async ({ browser }) => {
    const context = await browser.newContext({ storageState: 'auth.json' });
    const page = await context.newPage();
    await page.goto('http://localhost:3000/protected');
    await expect(page).toHaveURL('http://localhost:3000/protected');
    await expect(page.locator('h1')).toContainText('Protected');
  });

});