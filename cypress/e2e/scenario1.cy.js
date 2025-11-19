describe('Part 1 - Scenario 1: Section Title Verification', () => {
  beforeEach(() => {
    // Visit the AirportLabs homepage before each test
    cy.visit('/');
  });

  it('should display section title correctly on desktop', () => {
    const titleToFind = 'activity';

    cy.contains('h1, h2, h3', titleToFind, { matchCase: false })
      .scrollIntoView()
      .should('be.visible');

    cy.contains('h1, h2, h3', titleToFind, { matchCase: false })
      .then(($title) => {
        const fontSize = $title.css('font-size');
        expect(parseInt(fontSize)).to.be.greaterThan(16);

        const fontWeight = $title.css('font-weight');
        expect(parseInt(fontWeight)).to.be.at.least(300);
      });
  });

  it('should display section title correctly on mobile', () => {
    cy.viewport('iphone-6');
    cy.visit('/');

    cy.contains('h1, h2, h3', 'activity', { matchCase: false })
      .scrollIntoView()
      .should('be.visible');
  });
});

