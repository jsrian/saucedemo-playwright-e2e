import { expect, test } from '@playwright/test';
import { CHECKOUT_CUSTOMER, PRODUCTS, USERS } from '../fixtures/testData';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Fluxo de Compra (Checkout E2E)', () => {
  test('deve completar uma compra do login até a confirmação do pedido', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(page).toHaveURL(/.*\/cart\.html/);
    await expect(checkoutPage.cartItemNames).toHaveText([
      PRODUCTS.backpack,
      PRODUCTS.bikeLight,
    ]);

    await checkoutPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*\/checkout-step-one\.html/);

    await checkoutPage.fillCustomerInfo(
      CHECKOUT_CUSTOMER.firstName,
      CHECKOUT_CUSTOMER.lastName,
      CHECKOUT_CUSTOMER.postalCode
    );
    await expect(page).toHaveURL(/.*\/checkout-step-two\.html/);
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
    await expect(checkoutPage.summaryTotal).toContainText('Total: $');

    await checkoutPage.finishOrder();
    await expect(page).toHaveURL(/.*\/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText(
      'Thank you for your order!'
    );
    await expect(checkoutPage.completeText).toBeVisible();
  });
});
