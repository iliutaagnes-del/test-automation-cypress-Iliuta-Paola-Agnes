describe('Part 1 - Scenario 4: Logo Verification (with Negative Test)', () => {
  beforeEach(() => {
    // Visit homepage
    cy.visit('/');
  });

  it('should have a logo image at the top', () => {
    cy.get('img').first()
      .should('exist')
      .then(($logo) => {
        const width = $logo.width();
        const height = $logo.height();

        expect(width).to.be.greaterThan(0);
        expect(height).to.be.greaterThan(0);
      });
  });

  it('should have alt text on logo', () => {
    cy.get('img').first()
      .should('have.attr', 'alt');
  });

  it('should NOT have fake logo elements (negative test)', () => {
    cy.get('img[alt="WrongLogoName"]').should('not.exist');
    cy.get('img').should('have.length.at.least', 1);
  });

  it('logo should be clickable and link to homepage', () => {
    cy.get('a').first()
      .should('have.attr', 'href')
      .then((href) => {
        const validLinks = [
          '/',
          '#',
          '/index.html',
          'https://airportlabs.com',
          'https://airportlabs.com/'
        ];

        const isValid = validLinks.some(link => href === link) ||
                       href?.includes('airportlabs.com') ||
                       href?.startsWith('/') ||
                       href?.startsWith('#');

        expect(isValid).to.be.true;
      });
  });
});

