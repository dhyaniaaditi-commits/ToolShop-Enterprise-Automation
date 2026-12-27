
const { test: base } = require('@playwright/test');

const { generateTestUser } = require('../utils/data-generator');

const users = require('../test-data/users.json');

exports.test = base.extend({

    testUser: async ({}, use) => {

        const user = generateTestUser();

        await use(user);

    },

    staticUsers: async ({}, use) => {

        await use(users);

    },
    userData: async ({}, use) => {

    await use({
        ...users
    })}


});


exports.expect = base.expect;