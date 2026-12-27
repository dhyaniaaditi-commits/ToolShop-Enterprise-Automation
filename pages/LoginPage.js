class LoginPage {

    constructor(page) {
        this.page = page;
        this.emailInput = page.locator('[data-test="email"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-submit"]');
        this.emailError = page.locator('[data-test="email-error"]');
        this.passwordError = page.locator('[data-test="password-error"]');
        this.userMenu = page.getByText('Bob Smith');
        this.logoutButton = page.locator('[data-test="nav-sign-out"]');
    }

    async navigate() {
        await this.page.goto('https://practicesoftwaretesting.com/auth/login');
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async logout() {
    await this.userMenu.click();
    await this.logoutButton.click();
    }

}

module.exports = LoginPage;