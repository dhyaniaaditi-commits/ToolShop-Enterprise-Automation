class ProductOverviewPage {

    constructor(page) {

        this.page = page;
        // Product Listing Locators
        this.productCards = page.locator('a[data-test^="product-"]');
        this.productNames = page.locator('[data-test="product-name"]');
        this.productPrices = page.locator('[data-test="product-price"]');
        this.productImages = this.productCards.locator('img.card-img-top');
    }

    // Navigate to Product Overview
    async navigate() {
        await this.page.goto('https://practicesoftwaretesting.com/');
        await this.page.locator('[data-test^="product-"]').first().waitFor({state: 'visible' });

    }

    // Get all product cards
    getProductCards() {
        return this.productCards;
    }

    // Get all displayed product names
    async getProductNames() {
        const names = await this.productNames.allTextContents();
        return names.map(name => name.trim());
    }

    // Get all displayed product prices
    async getProductPrices() {

        const prices = await this.productPrices.allTextContents();
        return prices.map(price => Number(price.replace('$', '')));

    }

    async getProductCount() {
    await this.productCards.first().waitFor({ state: 'visible' });
    return await this.productCards.count();
    }

    getProductCard(index) {
    return this.productCards.nth(index);
    }

}

module.exports = ProductOverviewPage;