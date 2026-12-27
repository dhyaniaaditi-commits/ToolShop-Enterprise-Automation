const { test, expect } = require('../../fixtures/data-fixtures');

test('Validate user test data structure', async ({ staticUsers }) => {

    expect(staticUsers.validUser.email).toBeTruthy();

    expect(staticUsers.invalidUser.email).toBe('invalid-email');

    expect(staticUsers.emptyUser.email).toBe('');

    expect(staticUsers.boundaryUsers.minimumPassword.password).toBe('Test!');

    expect(staticUsers.admin.role).toBe('admin');

    expect(staticUsers.customer.role).toBe('customer');

    expect(staticUsers.guest.role).toBe('guest');

});