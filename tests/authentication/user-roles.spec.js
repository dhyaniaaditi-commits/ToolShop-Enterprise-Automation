const { test, expect } = require('../../fixtures/data-fixtures');

test('Verify user roles fixture', async ({ userData }) => {

    expect(userData.admin.role).toBe('admin');

    expect(userData.customer.role).toBe('customer');

    expect(userData.guest.role).toBe('guest');

    console.log('User roles fixture validated successfully');
    console.log(userData.customer.username);
    console.log(userData.customer.email);
    console.log(userData.manager.username);
    console.log(userData.manager.email);

});
