import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { Homepage } from '../pages/home.page';
import { Cartpage } from '../pages/cart.page';
import { Checkoutpage } from '../pages/checkout.page';
import { Completepage } from '../pages/complete.page';

test.describe('SauceDemo - Checkout E2E', () => {
  test('user bisa checkout 1 item', async ({ page }) => {
    const login = new LoginPage(page);
    const home = new Homepage(page);
    const cart = new Cartpage(page);
    const checkout = new Checkoutpage(page);
    const complete = new Completepage(page);


    await login.open();
    await login.assertReady();
    await login.loginWith(process.env.SAUCE_USER || '', process.env.SAUCE_PASS || '');
    
    await home.assertHomepage();
    await home.addToCartItem1();
    await home.assertBadge('1');
    await home.openCart();

    await cart.assertCartpage();
    await cart.checkout();

    await checkout.assertCheckoutpage();
    await checkout.fillInfo('Budi', 'QA', '12345');

    // 8) Finish
    await checkout.finish();

    // 9) Verifikasi sukses
    await complete.assertCompletePage();
  });
});
