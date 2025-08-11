import { Page, Locator, expect } from '@playwright/test';

export class Cartpage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartList: Locator;
  readonly checkoutBtn: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartList = page.locator('.cart_list');
    this.checkoutBtn = page.getByTestId('checkout');
  }

  async assertCartpage() {
    await expect(this.title).toHaveText('Your Cart');
    await expect(this.cartList).toBeVisible();
  }

  async checkout() {
    await this.checkoutBtn.click();
  }

}
