import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly logo: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator('.login_logo');
    this.username = page.getByPlaceholder('Username');   // or page.locator('#user-name')
    this.password = page.getByPlaceholder('Password');   // or page.locator('#password')
    this.loginBtn = page.getByRole('button', { name: 'Login' });
  }

  async open() {
    await this.page.goto('/');
  }

  async assertReady() {
    await expect(this.logo).toHaveText('Swag Labs');
  }

  async loginWith(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

}
