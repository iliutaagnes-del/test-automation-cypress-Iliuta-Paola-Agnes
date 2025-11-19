# Cypress Test Automation Project

Automated test suite using Cypress for testing AirportLabs website and e-commerce shopping flow.

## Project Structure

```
cypress-test-automation/
├── cypress/
│   ├── e2e/                                    # Test files
│   │   ├── scenario1.cy.js                    # Section title verification
│   │   ├── scenario2.cy.js                    # Statistics (data-driven)
│   │   ├── scenario3.cy.js                    # Social media links
│   │   ├── scenario4.cy.js                    # Logo with negative test
│   │   ├── scenario5.cy.js                    # Navigation menu
│   │   └── shopping-site.cy.js                # E-commerce flow
│   ├── fixtures/                              # Test data files
│   │   ├── socialLinks.json
│   │   └── statistics.json
│   ├── pages/                                 # Page Object Model
│   │   ├── WebsitePage.js
│   │   └── ShoppingPage.js
│   └── support/
│       ├── commands.js                        # Custom commands
│       └── e2e.js
├── cypress.config.js
├── package.json
├── TEST_DESIGN.md
└── README.md
```

## Technologies

- Cypress 13.17.0
- Node.js v24.11.1
- JavaScript ES6+

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cypress-test-automation
```

2. Install dependencies:
```bash
npm install
```

## Running Tests

Run all tests (headless):
```bash
npx cypress run
```

Run tests with UI:
```bash
npx cypress open
```

Run specific test:
```bash
npx cypress run --spec "cypress/e2e/scenario1.cy.js"
```

Run in specific browser:
```bash
npx cypress run --browser chrome
```

## Test Scenarios

### Part 1: AirportLabs Website

**Scenario 1: Section Title**
- Verifies section title text, font size, and font weight
- Tests on desktop and mobile viewports

**Scenario 2: Statistics (Data-Driven)**
- Verifies statistics section numbers
- Uses fixture data

**Scenario 3: Social Media Links**
- Checks link visibility and href correctness
- Validates domains

**Scenario 4: Logo (Negative Test)**
- Verifies logo visibility and dimensions
- Includes negative assertion
- Tests clickability

**Scenario 5: Navigation Menu**
- Checks menu visibility and links
- Tests mobile responsiveness

### Part 2: Shopping Site (CEL.ro)

E-commerce flow test:
1. Navigate to TV category
2. Filter by Samsung brand
3. Select TV and add to cart
4. Navigate to accessories category
5. Select accessory and add to cart
6. Verify cart contents and prices

## Key Features

**Page Object Model**
- Page elements separated from test logic
- Located in `cypress/pages/`

**Custom Commands**
- Reusable commands in `cypress/support/commands.js`
- Example: `verifyElementCSS`

**Data-Driven Tests**
- Test data in `cypress/fixtures/`
- Scenario 2 uses this approach

**Negative Testing**
- Scenario 4 includes negative assertions

## Configuration

Main settings in `cypress.config.js`:
- Base URL: https://airportlabs.com
- Viewport: 1280x720
- Video: enabled
- Screenshots: on failure

## Test Results

Results are saved in:
- Videos: `cypress/videos/`
- Screenshots: `cypress/screenshots/`

## Design Decisions

See `TEST_DESIGN.md` for:
- Why this structure was chosen
- What could be improved with more time
- Which parts are easy or hard to maintain

## Troubleshooting

If tests timeout:
```javascript
cy.get('element', { timeout: 10000 })
```

If elements aren't visible:
```javascript
cy.get('element').scrollIntoView().should('be.visible')
```
