// ==========================================
// Test Data Generator Utility
// Project: ToolShop-Enterprise-Automation
// ==========================================

// Generate unique email address
export function generateUniqueEmail() {
const timestamp = Date.now();
return `testuser_${timestamp}@example.com`;
}

// Generate unique username
export function generateUsername() {
const timestamp = Date.now();
return `testuser_${timestamp}`;
}

// Generate random quantity within specified range
export function generateRandomQuantity(min = 1, max = 10) {

if (!Number.isInteger(min) || !Number.isInteger(max)) {
    throw new Error('Minimum and maximum values must be integers');
}
if (min < 0 || max < min) {
    throw new Error('Invalid quantity range');
}
return Math.floor(Math.random() * (max - min + 1)) + min;

}

// Generate random string
export function generateRandomString(length = 8) {

if (!Number.isInteger(length) || length < 1) {
    throw new Error('Length must be a positive integer');
}
const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
let result = '';
for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters.charAt(randomIndex);
}
return result;

}

// Generate unique test user
export function generateTestUser() {

return {
    firstName: 'Test',
    lastName: 'User',
    email: generateUniqueEmail(),
    username: generateUsername(),
    password: 'TestPassword123!'
};

}

// Generate random product data
export function generateProductData() {

return {
    productName: `TestProduct_${generateRandomString(6)}`,
    quantity: generateRandomQuantity(1, 10),
    price: Number((Math.random() * 1000 + 100).toFixed(2))
};

}