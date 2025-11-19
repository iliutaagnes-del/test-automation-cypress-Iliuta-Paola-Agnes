class ShoppingPage {
  // Navigation
  getSearchBox() {
    return cy.get('input[name="search"], input[placeholder*="Caută"], input[name="query"]');
  }

  getCategoryMenu() {
    return cy.get('.navbar, .menu, [class*="navigation"]');
  }

  // Product listing
  getProductCards() {
    return cy.get('.product-item, .productListing, [class*="product"], article, .card');
  }

  getProductPrice(productCard) {
    return productCard.find('.price, [class*="price"], [class*="pret"]');
  }

  getProductRating(productCard) {
    return productCard.find('.rating, .star-rating, [data-rating]');
  }

  getProductTitle(productCard) {
    return productCard.find('.product-title, h2, .title');
  }

  getProductBrand(productCard) {
    return productCard.find('.product-brand, [data-brand]');
  }

  // Filters
  getBrandFilter(brand) {
    return cy.contains('label, a, button', brand, { matchCase: false });
  }

  getRatingFilter() {
    return cy.contains('label, a', 'Rating', { matchCase: false });
  }

  // Sorting
  getSortDropdown() {
    return cy.get('select[name="sort"], .sort-dropdown, [data-sort]');
  }

  // Product actions
  addToCart(productCard) {
    productCard.find('button:contains("Adauga"), .add-to-cart, [class*="cart"]').click({ force: true });
    cy.wait(1000);
  }

  // Cart
  getCartIcon() {
    return cy.get('.cart-icon, [class*="cart"], a[href*="cart"], a[href*="cos"]');
  }

  getCartItems() {
    return cy.get('.cart-item, [class*="cart-item"], tr, .item');
  }

  getCartTotal() {
    return cy.get('.cart-total, [class*="total"], .total-price');
  }

  // Utility methods
  extractPrice(priceText) {
    return parseFloat(priceText.replace(/[^\d,]/g, '').replace(',', '.'));
  }

  getRatingValue(ratingElement) {
    return ratingElement.invoke('attr', 'data-rating')
      .then((rating) => {
        return rating ? parseFloat(rating) : 0;
      });
  }
}

export default new ShoppingPage();
