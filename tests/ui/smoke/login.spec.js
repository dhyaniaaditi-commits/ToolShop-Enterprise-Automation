import { test, expect } from '../../../fixtures/data-fixtures';
const LoginPage = require('../../../pages/LoginPage');

test('Verify customer can login with valid credentials', async ({ page,userData }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(userData.customer.email,userData.customer.password);
    await expect(page).toHaveURL(/\/account$/);
    console.log('Login Successful for customer3@practicesoftwaretesting.com');
});

test('verify that login fails with an invalid email format.', async ({ page,userData }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(userData.invalidUser.email,userData.invalidUser.password);
    await expect(page.locator('[data-test="email-error"]')).toHaveText('Email format is invalid');
    console.log('Login failed as expected with an invalid email format.');
});

test('Verify login fails with an invalid password', async ({ page, userData }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(userData.customer.email,'WrongPassword123!');
    await expect(page.getByText('Invalid email or password', { exact: true })).toBeVisible();
});
test('Verify login fails with empty credentials', async ({ page , userData }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('', '');
    await expect(loginPage.emailError).toHaveText('Email is required');
    await expect(loginPage.passwordError).toHaveText('Password is required');
  
});
test('Verify login fails with empty password', async ({ page, userData  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(userData.customer.email, '');
    await expect(loginPage.passwordError).toHaveText('Password is required');
   
});
test('Verify login fails with empty email', async ({ page, userData }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('', userData.customer.password);
    await expect(loginPage.emailError).toHaveText('Email is required');
});
test('Verify customer can logout successfully', async ({ page, userData }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(userData.customer.email, userData.customer.password);
    await expect(page).toHaveURL(/\/account$/);
    await loginPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
});