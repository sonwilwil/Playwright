import { test, expect } from '@playwright/test';

test.describe('SauceDemo - Checkout E2E', () => {
  test('user bisa checkout 1 item', async ({ page }) => {
    // 1) Login
    await page.goto('/');
    await expect(page.locator('.login_logo')).toHaveText('Swag Labs');

    await page.getByPlaceholder('Username').fill(process.env.SAUCE_USER || '');
    await page.getByPlaceholder('Password').fill(process.env.SAUCE_PASS || '');
    await page.getByRole('button', { name: 'Login' }).click();
    // 2) Inventory muncul
    await expect(page.locator('#inventory_container').first()).toBeVisible();

    // 3) Add to cart by data-test
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    // 4) Badge muncul "1"
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // 5) Buka cart
    await page.locator('a.shopping_cart_link').click();

    // 6) Cart page ready + checkout
    await expect(page.locator('.cart_list')).toBeVisible();
    await page.getByTestId('checkout').click();

    // 7) Isi form checkout
    await page.getByTestId('firstName').fill('Budi');
    await page.getByTestId('lastName').fill('QA');
    await page.getByTestId('postalCode').fill('12345');
    await page.getByTestId('continue').click();

    // 8) Finish
    await page.getByTestId('finish').click();

    // 9) Verifikasi sukses
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });
});
