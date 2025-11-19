class AirportLabsPage {
  // Navigation elements
  getLogo() {
    return cy.get('img, svg, [class*="logo"]');
  }

  // Section selectors
  getSectionTitle(sectionName) {
    return cy.contains('h1, h2, h3, h4, h5, h6', sectionName, { matchCase: false });
  }

  getSectionByText(text) {
    return cy.contains(text).parents('section').first();
  }

  // Statistics section
  getStatisticsSection() {
    return cy.contains('h1, h2, h3', 'activity', { matchCase: false }).parent().parent();
  }

  // Social media links
  getSocialLinks() {
    return cy.get('a[href*="linkedin"], a[href*="facebook"], a[href*="twitter"], a[href*="instagram"]');
  }

  getSocialLinkByPlatform(platform) {
    return cy.get(`a[href*="${platform.toLowerCase()}"]`);
  }

  // Navigation menu
  getNavigationMenu() {
    return cy.get('nav, .navbar, .menu');
  }

  // Footer
  getFooter() {
    return cy.get('footer');
  }
}

export default new AirportLabsPage();

