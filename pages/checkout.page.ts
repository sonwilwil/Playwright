import { Page, Locator, expect } from '@playwright/test';

export class Checkoutpage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartList: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueBtn: Locator;
  readonly finishBtn: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueBtn = page.getByTestId('continue');
    this.finishBtn = page.getByTestId('finish');
  }

  async assertCheckoutpage() {
    await expect(this.title).toHaveText('Checkout: Your Information');
    await expect(this.firstName).toBeVisible();
    await expect(this.lastName).toBeVisible();
    await expect(this.postalCode).toBeVisible();
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueBtn.click();
  }

  async finish() {
    await this.finishBtn.click();
  }

}
