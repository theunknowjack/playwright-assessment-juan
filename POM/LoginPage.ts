// POM/LoginPage.ts
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    
    this.usernameInput = page.locator('#username'); 
    this.passwordInput = page.locator('#password');
    // Your fixed button locator
    this.loginButton = page.getByRole('button', { name: 'Login' });
    
    // *** THE FIX FOR TEST 2 ***
    // Old way: page.locator('.alert-danger') -> Failed
    // New way: Find whatever element contains the text "Invalid credentials"
    this.errorMessage = page.getByText('Invalid credentials'); 
  }

  async goto() {
    await this.page.goto('http://localhost:3000/');
  }

  async login(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}