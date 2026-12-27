const { test, expect } = require('../../fixtures/data-fixtures');

const invalidScenarios = [
    {
        name: 'Invalid email registration',
        userKey: 'invalidUser'
    },
    {
        name: 'Empty user registration',
        userKey: 'emptyUser'
    }
];

for (const scenario of invalidScenarios) {

    test(`Registration - ${scenario.name}`, async ({ staticUsers }) => {

        const user = staticUsers[scenario.userKey];

        console.log('Executing:', scenario.name);

        console.log('Test Email:', user.email);

        expect(user).toBeDefined();

    });

}