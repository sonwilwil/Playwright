import { Page, Locator, expect } from '@playwright/test';

export class Completepage {
  readonly page: Page;
  readonly title: Locator;
  readonly complete: Locator;
  
  

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.complete = page.locator('.complete-header');
  }

  async assertCompletePage() {
    await expect(this.title).toHaveText('Checkout: Complete!');
    await expect(this.complete).toBeVisible();
  }
  
}
