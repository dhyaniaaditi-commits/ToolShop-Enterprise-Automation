Test Data Management

Project: ToolShop-Enterprise-Automation
Document Type: Test Data Management Framework
Version: 1.0
Status: Initial Draft


1. Objective

The objective of this document is to define the implementation approach for managing test data within the ToolShop Enterprise Automation framework.

While the Test Data Strategy defines what needs to be managed, this document defines how test data will be created, maintained, consumed, isolated, and cleaned up during automated test execution.

The framework aims to achieve:

* Reusable test data management.
* Independent automated test execution.
* Dynamic test data generation.
* API-driven test data provisioning.
* Consistent test execution across environments.
* Secure credential management.
* Automated test data cleanup.

2. Scope

The implementation covers:

1. Static test data management.
2. Dynamic test data generation.
3. JSON-based data storage.
4. Environment-based configuration.
5. Playwright fixtures.
6. API-driven test data creation.
7. Test data validation.
8. Test data cleanup.
9. Parallel execution data isolation.

3. Proposed Framework Architecture

The following architecture will be adopted:

ToolShop-Enterprise-Automation/
│
├── config/
│   └── environment.js
│
├── test-data/
│   ├── users.json
│   ├── products.json
│   ├── cart.json
│   ├── checkout.json
│   └── negative-data.json
│
├── fixtures/
│   ├── test-fixtures.js
│   └── data-fixtures.js
│
├── utils/
│   ├── data-generator.js
│   ├── api-helper.js
│   └── cleanup-helper.js
│
├── tests/
│   ├── ui/
│   ├── api/
│   └── integration/
│
├── .env
├── .env.example
└── playwright.config.js

Note: This is the proposed target architecture. Existing folders should be reused where appropriate rather than duplicated.

4. Static Test Data Management

Static test data will be maintained in external JSON files.

This approach separates test implementation from test data.

Example: users.json

{
  "validUser": {
    "email": "testuser@example.com",
    "password": "TestPassword123!"
  },
  "invalidUser": {
    "email": "invalid-email",
    "password": "wrongpassword"
  },
  "emptyUser": {
    "email": "",
    "password": ""
  }
}

Consuming JSON Data in Playwright

import { test, expect } from '@playwright/test';
import users from '../../test-data/users.json';
test('Validate login functionality', async ({ page }) => {
    await page.goto('/');
    console.log('Test Email:', users.validUser.email);
});

Benefits:

* Easy maintenance.
* Improved reusability.
* Separation of concerns.
* Simplified test data updates.

Security: Do not place actual passwords or sensitive credentials in committed JSON files.

5. Dynamic Test Data Generation

Dynamic data generation prevents duplicate data conflicts during repeated test execution.

Example: data-generator.js

export function generateUniqueEmail() {
    return `test_${Date.now()}@example.com`;
}
export function generateUsername() {
    return `user_${Date.now()}`;
}
export function generateRandomQuantity(min = 1, max = 10) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

Usage in Playwright

import { test, expect } from '@playwright/test';
import { generateUniqueEmail } from '../../utils/data-generator.js';
test('Generate unique test data', async ({ page }) => {
    const email = generateUniqueEmail();
    console.log('Generated Email:', email);
});

Enterprise consideration: Timestamp-based values are suitable for basic uniqueness. For highly parallel execution, use UUIDs or another collision-resistant identifier.

6. Environment-Based Test Data Management

Different environments may require different configurations.

Configuration should be externalized rather than hardcoded.

Example: .env.example

BASE_URL=https://example.com
TEST_ENV=qa
API_BASE_URL=https://api.example.com

Actual credentials should be supplied through approved environment variables or a secrets manager.

Example: environment.js

export const config = {
    baseURL: process.env.BASE_URL,
    apiBaseURL: process.env.API_BASE_URL,
    environment: process.env.TEST_ENV || 'qa'
};

Important: Never commit the actual .env file containing credentials or secrets to GitHub.

7. Playwright Fixtures for Test Data

Fixtures will be used to provide reusable test data and setup operations.

Example: data-fixtures.js

import { test as base } from '@playwright/test';
export const test = base.extend({
    testUser: async ({}, use) => {
        const user = {
            email: `test_${Date.now()}@example.com`,
            password: 'TestPassword123!'
        };
        await use(user);
    }
});
export { expect } from '@playwright/test';

Using the Fixture

import { test, expect } from '../../fixtures/data-fixtures.js';
test('Validate generated user data', async ({ testUser }) => {
    console.log(testUser.email);
});

Fixtures help centralize test setup and improve maintainability.

8. API-Driven Test Data Creation

Whenever supported by the application, APIs should be used to create test data.

For example:

* Create a user through an API.
* Retrieve product details through an API.
* Create or retrieve cart information.
* Prepare order-related test data.

Playwright provides APIRequestContext for API interactions.

Example

import { test, expect } from '@playwright/test';
test('Validate API availability', async ({ request }) => {
    const response = await request.get('/api/products');
    expect(response.ok()).toBeTruthy();
});

Note: The endpoint above is illustrative. Actual endpoints must be identified from the ToolShop application before implementation.

API-based provisioning can reduce UI setup time and make end-to-end tests more efficient.

9. Test Data Validation

Test data should be validated before executing business workflows.

Examples:

Validation	            Expected Result
Email format	        Valid email format
Password	            Meets application requirements
Product ID	            Exists in application
Product quantity	    Within supported limits
Product availability	Product available for purchase
Shipping details	    Mandatory fields populated
Payment details	        Approved sandbox data

Invalid data should be rejected before it causes unnecessary downstream test failures.

10. Test Data Cleanup

Temporary test data should be cleaned up after execution.

Cleanup mechanisms should be implemented using Playwright fixtures or appropriate teardown hooks.

Example

import { test } from '@playwright/test';
test.afterEach(async ({ page }) => {
    console.log('Executing test cleanup');
});

This is an illustrative cleanup hook. Actual cleanup operations must be implemented using supported application APIs or UI workflows.

Cleanup should:

* Remove temporary records where supported.
* Avoid modifying shared test accounts.
* Preserve records needed for verification.
* Handle cleanup failures without hiding the original test failure.

11. Parallel Execution and Data Isolation

Parallel execution introduces potential data conflicts.

Examples:

* Two tests registering the same email address.
* Multiple tests updating the same shopping cart.
* Concurrent modifications to the same order.
* Shared authentication sessions.

The following practices will be adopted:

1. Generate unique data for each test.
2. Avoid shared mutable test accounts.
3. Use isolated browser contexts.
4. Use worker-specific data where appropriate.
5. Avoid dependencies between test cases.
6. Clean up test-created records independently.

12. Error Handling and Logging

Test data operations should provide meaningful execution logs.

Important information to capture:

* Test data creation status.
* Unique test data identifiers.
* API response status.
* Data validation failures.
* Cleanup execution status.
* Unexpected application responses.

Sensitive information such as passwords, access tokens, and payment details must never be included in logs.

13. Implementation Standards

Area	                        Standard
Static Data	                    JSON
Dynamic Data	                JavaScript utility functions
Reusable Setup	                Playwright fixtures
API Provisioning	            Playwright APIRequestContext
Configuration	                Environment variables
Secrets	                        Approved secret management
Cleanup                     	Fixtures and teardown mechanisms
Parallel Execution          	Isolated test data
Reporting                   	Playwright HTML Reports

14. Risks and Mitigation

Risk	                                        Mitigation
Duplicate test data	                    Generate unique identifiers
Hardcoded credentials	                Use environment variables
Shared data conflicts	                Implement data isolation
Stale records	                        Implement cleanup mechanisms
API dependency failures	                Add API response validation
Cleanup failures	                    Capture cleanup errors separately
Environment inconsistency	            Maintain environment-specific configuration

15. Implementation Roadmap

The implementation will follow these stages:

Phase	        Activity	                    Status
1	Create test-data directory	                Planned
2	Create static JSON datasets	                Planned
3	Implement dynamic data generator	        Planned
4	Configure environment management	        Planned
5	Implement reusable Playwright fixtures	    Planned
6	Implement API-based data provisioning	    Planned
7	Implement cleanup mechanisms	            Planned
8	Validate parallel execution	                Planned

16. Future Enhancements

The framework will eventually incorporate:

* Centralized test data management.
* Database-driven test data provisioning.
* Automated synthetic data generation.
* AI-assisted test data generation.
* Agentic test data preparation workflows.
* Automated data lifecycle management.
* Cross-environment test data validation.


Document Status: Version 1.0 - Initial Draft
Project: ToolShop-Enterprise-Automation