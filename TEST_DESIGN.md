# Test Design Documentation

## Why This Structure Was Chosen

### 1. Page Object Model (POM)

I chose POM to separate test logic from page elements. This means when the UI changes, I only need to update the page object files, not every single test. It also makes the tests more readable since they focus on what to test rather than how to find elements.

Files:
- `cypress/pages/WebsitePage.js` - Contains all website selectors
- `cypress/pages/ShoppingPage.js` - Contains shopping site selectors

### 2. Custom Cypress Commands

I created custom commands to avoid repeating the same code in multiple tests. For example, instead of writing the same visibility and CSS checks everywhere, I have a `verifyElementCSS` command that does it all at once.

Location: `cypress/support/commands.js`

### 3. Fixtures for Data-Driven Tests

I put test data in JSON files rather than hardcoding it in the tests. This makes it easier to add new test cases without modifying the actual test code. Scenario 2 uses this approach for the statistics data.

Files:
- `cypress/fixtures/statistics.json`
- `cypress/fixtures/socialLinks.json`

### 4. Separate Test Files

Each scenario has its own file, which makes it easier to run individual tests and identify failures quickly. It also allows for parallel execution if needed.

---

## What I Would Add With 2 More Hours

### Better Error Handling
- More descriptive assertion messages
- Proper handling of loading states and timeouts
- Retry logic for elements that load slowly

### Additional Test Coverage
- API tests to verify the backend
- Accessibility tests
- Performance monitoring (page load times)
- Cross-browser testing

### CI/CD Integration
- GitHub Actions workflow
- Automated test reports
- Tests running on every pull request

### Shopping Site Improvements
- Actually verify ratings are 3+ stars (currently not implemented)
- Proper price sorting to get most/least expensive
- More detailed cart verification
- Complete the checkout flow

### Better Selectors
- Replace `cy.wait()` delays with proper API interception
- Add fallback selectors for reliability
- Use data attributes where possible

---

## Parts That Are Easy vs Hard to Maintain

### Easy to Maintain

**Page Objects**
When selectors change, I only update one place. For example, if a selector changes, I update the page object file and all tests work again.

**Custom Commands**
These are used across multiple tests, so fixing or improving them once benefits everything. The `verifyElementCSS` command is a good example.

**Fixture Data**
Anyone can update JSON files without touching code. Adding a new social link to test is just adding a line to `socialLinks.json`.

**Test Organization**
Each test file has a clear purpose and descriptive test names, making it obvious what broke when something fails.

### Hard to Maintain

**CSS Selectors**
Class names like `.product-card` or `.price` tend to change when developers refactor CSS. I tried to use more specific selectors, but some are still fragile.

**Text-Based Selectors**
Things like `cy.contains('Our Activity in Numbers')` will break if the text changes. This is particularly risky for sites that might add translations later.

**Shopping Site Tests**
CEL.ro can change their layout anytime since we don't control it. The test tries to handle different structures, but major redesigns would require updates.

**Fixed Waits**
I used `cy.wait(2000)` in several places, which isn't ideal. Sometimes it's too short on slow networks, sometimes too long. Should be replaced with proper API waiting.

**Dynamic Content**
Products and statistics load via JavaScript, so timing can be tricky. I added waits, but intercepting the actual API calls would be more reliable.

**Price Parsing**
The code extracts prices using regex, which works now but could break if the format changes (like switching from "2.999 lei" to "2999 RON").

---

## How to Make It More Maintainable

The main improvements would be:
1. Use `data-testid` attributes instead of CSS classes
2. Replace fixed waits with `cy.intercept()` for API calls
3. Add multiple fallback selectors
4. Regular updates after UI changes
5. Better error messages
6. Test against a staging environment instead of production

The current structure works well for getting tests running quickly, and the POM pattern means most maintenance is localized to the page object files rather than scattered across all tests.
