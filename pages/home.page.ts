import { Page, Locator, expect } from '@playwright/test';

export class Homepage {
  readonly page: Page;
  readonly logo: Locator;
  readonly item1: Locator;
  readonly badge: Locator;
  readonly cart: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator('.app_logo');
    this.item1 = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.badge = page.getByTestId('shopping-cart-badge');
    this.cart = page.locator('a.shopping_cart_link');
  }

  async assertHomepage() {
    await expect(this.logo).toHaveText('Swag Labs');
  }

  async addToCartItem1() {
    await this.item1.click();
  }

  async assertBadge(qty: string) {
    await expect(this.badge).toHaveText(qty);
  }

  async openCart() {
    await this.cart.click();
  }

}
