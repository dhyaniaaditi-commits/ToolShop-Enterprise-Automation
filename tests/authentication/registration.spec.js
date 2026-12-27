const { test, expect } = require('../../fixtures/data-fixtures');

test('Verify registration test data generation', async ({ testUser }) => {

console.log('Generated Email:', testUser.email);
console.log('Generated Username:', testUser.username);
expect(testUser.email).toBeTruthy();
expect(testUser.username).toBeTruthy();

});
test('Verify unique test data generation', async ({ testUser }) => {

    console.log('Second Test Email:', testUser.email);

    console.log('Second Test Username:', testUser.username);

    expect(testUser.email).toBeTruthy();

});