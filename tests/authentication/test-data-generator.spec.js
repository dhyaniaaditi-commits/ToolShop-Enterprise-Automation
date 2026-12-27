import { test, expect } from '@playwright/test';

import {
    generateUniqueEmail,
    generateUsername,
    generateRandomQuantity,
    generateTestUser,
    generateProductData
} from '../../utils/data-generator.js';

test('Validate dynamic test data generation', async () => {

    const email = generateUniqueEmail();
    const username = generateUsername();
    const quantity = generateRandomQuantity();

    const user = generateTestUser();
    const product = generateProductData();

    console.log('Generated Email:', email);
    console.log('Generated Username:', username);
    console.log('Generated Quantity:', quantity);
    console.log('Generated User:', user);
    console.log('Generated Product:', product);

    expect(email).toContain('@example.com');
    expect(quantity).toBeGreaterThanOrEqual(1);
    expect(quantity).toBeLessThanOrEqual(10);
    expect(user.email).toContain('@example.com');

});