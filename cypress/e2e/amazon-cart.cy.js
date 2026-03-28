describe('Add product to cart', () => {
  it('opens amazon', () => {
    cy.visit('/')
  })
  it.only('looks for keyboards', () => {
    cy.visit('/')
    cy.get("#twotabsearchtextbox").type('teclado mecánico')
    cy.get("#nav-search-submit-button").click()
    cy.get('.s-result-item[data-asin!=""]')
    .first()
    .find('img.s-image')
    .click()

    cy.get("#add-to-cart-button").click()
    cy.get('body').then(($body) => {
      if ($body.find('#attach-warranty-close-icon').length > 0) {
        cy.get("#attachSiNoCoverage").click()
      }
    })
    

  })
})