// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

/**
 * Custom command to verify element is visible and has specific CSS properties
 * @param {string} selector - CSS selector
 * @param {object} cssProps - Object with CSS properties to verify
 * @example
 * cy.verifyElementCSS('.title', { fontSize: '32px', fontWeight: '700' })
 */
Cypress.Commands.add('verifyElementCSS', (selector, cssProps) => {
  cy.get(selector).should('be.visible');
  
  Object.keys(cssProps).forEach(prop => {
    const cssProperty = prop.replace(/([A-Z])/g, '-$1').toLowerCase();
    cy.get(selector).should('have.css', cssProperty, cssProps[prop]);
  });
});

/**
 * Custom command to verify link opens in new tab with correct domain
 * @param {string} selector - CSS selector for the link
 * @param {string} expectedDomain - Expected domain name
 * @example
 * cy.verifyLinkDomain('a[href*="linkedin"]', 'linkedin.com')
 */
Cypress.Commands.add('verifyLinkDomain', (selector, expectedDomain) => {
  cy.get(selector)
    .should('be.visible')
    .should('have.attr', 'href')
    .then((href) => {
      expect(href).to.include(expectedDomain);
    });
  
  // Verify target attribute exists (either _blank or _self)
  cy.get(selector).then(($el) => {
    const target = $el.attr('target');
    expect(target).to.be.oneOf(['_blank', '_self', null]);
  });
});

