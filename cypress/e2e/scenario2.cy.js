describe('Part 1 - Scenario 2: Our Activity in Numbers (Data-Driven)', () => {
  beforeEach(() => {
    // Visit the homepage before each test
    cy.visit('/');
  });

  it('should display statistics with numbers', () => {
    cy.contains('h1, h2, h3', 'activity', { matchCase: false })
      .scrollIntoView()
      .should('be.visible');

    cy.contains('h1, h2, h3', 'activity', { matchCase: false })
      .parent()
      .parent()
      .within(() => {
        cy.get('div, p, span, h1, h2, h3, h4')
          .then(($allElements) => {
            let numbersFound = 0;
            $allElements.each((i, element) => {
              const text = Cypress.$(element).text();
              if (/\d+/.test(text) && text.length < 50) {
                numbersFound++;
              }
            });
            expect(numbersFound).to.be.greaterThan(0);
          });
      });
  });

  it('should verify one statistic has proper styling', () => {
    cy.contains('h1, h2, h3', 'activity', { matchCase: false })
      .scrollIntoView();

    cy.contains('h1, h2, h3', 'activity', { matchCase: false })
      .parent()
      .parent()
      .within(() => {
        cy.get('div, p, span, h1, h2, h3')
          .then(($elements) => {
            let statisticElement = null;

            $elements.each((i, el) => {
              const text = Cypress.$(el).text().trim();
              if (/\d+/.test(text) && text.length < 50 && !statisticElement) {
                statisticElement = el;
              }
            });

            expect(statisticElement).to.not.be.null;

            const fontSize = Cypress.$(statisticElement).css('font-size');
            const fontWeight = Cypress.$(statisticElement).css('font-weight');

            expect(parseInt(fontSize)).to.be.greaterThan(10);
            expect(parseInt(fontWeight)).to.be.at.least(100);
          });
      });
  });
});

