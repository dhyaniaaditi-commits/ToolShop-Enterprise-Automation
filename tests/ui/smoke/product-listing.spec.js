import { test, expect } from '@playwright/test';
const ProductOverviewPage = require('../../../pages/ProductOverviewPage');

test('PO001 - Verify products are displayed on the listing page', async ({ page }) => {
    const productOverviewPage = new ProductOverviewPage(page);
    await productOverviewPage.navigate();

    const productCards = await productOverviewPage.getProductCards();
    const productNames = await productOverviewPage.getProductNames();
    const productPrices = await productOverviewPage.getProductPrices();

    await expect(productCards.first()).toBeVisible();
    const productCount = await productCards.count();
   
    console.log(`Total products displayed: ${productCount}`);
    console.log('Product names:', productNames);
    console.log('Product prices:', productPrices);

    //Assert that at least one product is displayed and product names and prices are not empty
    expect(productCount).toBeGreaterThan(0);
    expect(productNames.length).toBeGreaterThan(0);
    expect(productPrices.length).toBeGreaterThan(0);
    
    // another way of asserting that product names and prices are not empty and all values are fetched
    await expect(productOverviewPage.productNames).toHaveCount(productCount);
    await expect(productOverviewPage.productPrices).toHaveCount(productCount);

    console.log('Products are displayed on the listing page with names and prices.');
});

test('PO002- Verify each product displays mandatory information', async ({ page }) => {

    const productOverviewPage = new ProductOverviewPage(page);
    await productOverviewPage.navigate();
    const productCount = await productOverviewPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    for (let i = 0; i < productCount; i++) {

        const productCard = productOverviewPage.getProductCard(i);
        await expect(productCard.locator('[data-test="product-name"]')).toBeVisible();
        await expect(productCard.locator('[data-test="product-price"]')).toBeVisible();
        await expect(productCard.locator('img')).toBeVisible();
    }
    console.log('Products are displayed on the listing page with names, prices, and images.');
});