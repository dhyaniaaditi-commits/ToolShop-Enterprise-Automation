const { test: base } = require('@playwright/test');

const { generateTestUser } = require('../utils/data-generator');

exports.test = base.extend({

testUser: async ({}, use) => {
    const user = generateTestUser();
    await use(user);
}

});

exports.expect = base.expect;