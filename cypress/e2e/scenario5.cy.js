describe('Part 1 - Scenario 5: Navigation Menu (Custom Scenario)', () => {
  beforeEach(() => {
    // Visit homepage
    cy.visit('/');
  });

  it('should have a navigation menu with links', () => {
    cy.get('nav, .navbar, .menu').first()
      .should('be.visible');

    cy.get('nav, .navbar, .menu').first().within(() => {
      cy.get('a, button').should('have.length.at.least', 1);
      cy.get('a, button').first().should('be.visible');
    });
  });

  it('navigation links should have valid hrefs', () => {
    cy.get('nav, .navbar, .menu').first().within(() => {
      cy.get('a').each(($link) => {
        cy.wrap($link).should('have.attr', 'href');
      });

      cy.get('a').should('have.length.at.least', 1);
    });
  });

  it('should work on mobile screens', () => {
    cy.viewport('iphone-6');
    cy.visit('/');

    cy.get('body').then(($body) => {
      const hasHamburger = $body.find('.hamburger, .menu-toggle, button[aria-label*="menu"]').length > 0;

      if (hasHamburger) {
        cy.get('.hamburger, .menu-toggle, button[aria-label*="menu"]')
          .first()
          .should('be.visible');
      } else {
        cy.get('nav, .navbar, .menu').should('exist');
      }
    });
  });
});

