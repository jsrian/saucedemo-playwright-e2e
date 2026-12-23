import { expect, test } from '@playwright/test';
import { LOGIN_ERRORS, USERS } from '../fixtures/testData';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Autenticação no SauceDemo', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('deve realizar login com sucesso utilizando usuário padrão válido', async ({
    page,
  }) => {
    const inventoryPage = new InventoryPage(page);

    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/.*\/inventory\.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryList).toBeVisible();
  });

  test('deve exibir erro ao tentar login com usuário bloqueado', async ({
    page,
  }) => {
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

    await expect(page).not.toHaveURL(/.*\/inventory\.html/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(LOGIN_ERRORS.lockedOut);
  });

  test('deve exibir erro ao tentar login com credenciais inválidas', async ({
    page,
  }) => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);

    await expect(page).not.toHaveURL(/.*\/inventory\.html/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      LOGIN_ERRORS.invalidCredentials
    );
  });

  test('deve exibir erro ao tentar login sem preencher o nome de usuário', async ({
    page,
  }) => {
    await loginPage.login(
      USERS.emptyUsername.username,
      USERS.emptyUsername.password
    );

    await expect(page).not.toHaveURL(/.*\/inventory\.html/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      LOGIN_ERRORS.usernameRequired
    );
  });
});
