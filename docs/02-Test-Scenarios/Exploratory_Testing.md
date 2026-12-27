ToolShop - Exploratory Testing

Project: ToolShop-Enterprise-Automation
Document: Exploratory Testing
Version: 1.0
Status: In Progress
Application: Practice Software Testing - Toolshop
Environment: Hosted Demo
Execution Type: Manual



1. Objective

Explore the Toolshop application to understand its business workflows, identify functional behaviour, discover potential defects and determine automation opportunities.

Exploratory testing will be performed before implementing automated test cases.

2. Test Environment

Attribute	Details
Application	Practice Software Testing - Toolshop
Environment	Hosted Demo
Browser	Safari / Chrome
Operating System	macOS
Testing Type	Exploratory
Execution Status	In Progress

3. Exploratory Test Scenarios

Scenario ID	Feature	Scenario	Priority	Status
EXP001	Product Catalogue	Verify product catalogue loads	High	Pending
EXP002	Product Search	Search for an existing product	High	Pending
EXP003	Product Search	Search for a non-existing product	Medium	Pending
EXP004	Product Filtering	Filter products by category	Medium	Pending
EXP005	Product Sorting	Sort products by price	Medium	Pending
EXP006	Product Details	Open a product details page	High	Pending
EXP007	Authentication	Login with valid credentials	High	Pending
EXP008	Authentication	Login with invalid credentials	High	Pending
EXP009	Authentication	Verify logout functionality	Medium	Pending
EXP010	Shopping Cart	Add a product to cart	High	Pending
EXP011	Shopping Cart	Update product quantity	Medium	Pending
EXP012	Shopping Cart	Remove a product from cart	Medium	Pending
EXP013	Checkout	Complete checkout workflow	Critical	Pending
EXP014	Order Management	Verify order history	High	Pending
EXP015	Invoice	Verify invoice generation	Medium	Pending

Note: All scenarios are proposed exploration activities. No execution results are assumed.

4. Detailed Exploration Log

EXP001 - Product Catalogue

Objective: Verify product catalogue availability.

Attribute	Details
Preconditions	Application is accessible
Test Steps	1. Open Toolshop homepage.
	2. Navigate to product catalogue.
	3. Observe product listings.
Expected Result	Product catalogue should display available products.
Actual Result	Pending execution
Status	Not Executed

EXP002 - Product Search

Objective: Verify product search functionality.

Attribute	Details
Preconditions	Product catalogue is accessible
Test Steps	1. Enter an existing product name.
	2. Execute search.
	3. Observe the results.
Expected Result	Matching products should be displayed.
Actual Result	Pending execution
Status	Not Executed

EXP003 - Product Filtering

Objective: Verify category-based filtering.

Attribute	Details
Preconditions	Product catalogue contains products
Test Steps	1. Select a product category.
	2. Apply the filter.
	3. Observe the results.
Expected Result	Only products belonging to the selected category should appear.
Actual Result	Pending execution
Status	Not Executed

5. Defect and Observation Log

Observation ID	Scenario ID	Description	Severity	Status
OBS001	-	No observations recorded yet	-	Open

Any unexpected behaviour discovered during exploration will be documented here.

6. Automation Opportunities

The following areas are candidates for Playwright automation:

* Product search and filtering.
* Product details validation.
* Authentication workflows.
* Shopping cart operations.
* Checkout workflows.
* Order history validation.
* Invoice verification.

Automation feasibility will be evaluated after manual exploration.

7. Exit Criteria

Exploratory testing will be considered complete when:

1. All critical business workflows have been explored.
2. Expected and actual behaviour has been documented.
3. Significant observations and defects have been recorded.
4. Automation candidates have been identified.
5. Testing gaps and risks have been reviewed.



Document Owner: Aaditi Dhyani
Review Status: In Progress


Product Overview – Exploratory Testing Findings

Findings

1. Search Validation

EXP001 – Minimum Search Length

* Observation: Searching with 2 characters does not display a validation error.
* Expected: Search should enforce the minimum 3-character requirement.
* Status: Potential defect – validation behaviour requires investigation.

EXP002 – Maximum Search Length

* Observation: Searching with 41 characters does not display a validation error.
* Expected: Search should enforce the maximum 40-character requirement.
* Status: Potential defect – validation behaviour requires investigation.

2. Filter and Sorting Functionality

EXP003 – Reset Filters

* Observation: No Reset/Clear Filters option is available.
* Status: Feature unavailable.

EXP004 – Reset Sorting

* Observation: No Reset Sorting option is available.
* Status: Feature unavailable.

EXP005 – Reset Price Range

* Observation: No Reset Price Range option is available.
* Status: Feature unavailable.

3. Discount and Stock Information

EXP006 – Discount Information

* Observation: No discount information section is available.
* Status: Feature unavailable.

EXP007 – Stock Information

* Observation: No stock availability information section is available.
* Status: Feature unavailable.

Summary

Total findings: 7

Category	Findings
Potential validation defects	2
Missing reset functionality	3
Missing product information	2
Total	7

Recommendations

1. Investigate search validation for minimum and maximum character limits.
2. Evaluate whether reset functionality should be introduced for filters, sorting, and price range.
3. Confirm whether discount and stock information are supported requirements.
4. Update functional test scenarios based on actual application capabilities.

Exploratory testing status: COMPLETED.