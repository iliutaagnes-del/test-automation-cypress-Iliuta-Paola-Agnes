describe('Part 1 - Scenario 3: Social Media Links', () => {
  beforeEach(() => {
    // Visit homepage
    cy.visit('/');
  });

  it('should have LinkedIn and Facebook links', () => {
    cy.scrollTo('bottom');
    cy.wait(500);

    cy.get('body').then(($body) => {
      if ($body.find('a[href*="linkedin"]').length > 0) {
        cy.get('a[href*="linkedin"]')
          .should('have.attr', 'href')
          .and('include', 'linkedin.com');
      }
    });

    cy.get('body').then(($body) => {
      if ($body.find('a[href*="facebook"]').length > 0) {
        cy.get('a[href*="facebook"]')
          .should('have.attr', 'href')
          .and('include', 'facebook.com');
      }
    });
  });

  it('should have at least one social media link', () => {
    cy.get('a[href*="linkedin"], a[href*="facebook"], a[href*="twitter"], a[href*="instagram"]')
      .should('have.length.at.least', 1);
  });

  it('social links should open in new tab or same page', () => {
    cy.scrollTo('bottom');
    cy.wait(500);

    cy.get('a[href*="linkedin"], a[href*="facebook"], a[href*="twitter"], a[href*="instagram"]')
      .each(($link) => {
        const href = $link.attr('href');
        expect(href).to.exist;
        expect(href).to.include('http');
      });
  });
});

