// https://on.cypress.io/api

describe('Landing page', () => {
  it('filters, compares, and navigates to a product detail', () => {
    cy.visit('/')
    cy.contains('h1', 'Discover products')

    cy.get('input[type="search"]').type('Aurora')
    cy.contains('[data-cy="product-card"]', 'Aurora')

    cy.contains('[data-cy="product-card"]', 'Aurora')
      .contains('button', 'Compare')
      .click()

    cy.contains('Compare list')

    cy.get('[data-cy="product-card"]').first().click()
    cy.url().should('include', '/product/')
    cy.contains('button', 'Add to cart')
  })
})
