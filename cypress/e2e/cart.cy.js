describe("Carrinho", () => {
  beforeEach(function () {
    cy.fixture("users").then((users) => {
      cy.login(users.validUser.username, users.validUser.password);
    });
  });

  it("CT-003 - adicionar produto ao carrinho", () => {
    cy.addProductToCart("Sauce Labs Backpack");

    cy.get(".shopping_cart_badge").should("contain", "1");
  });
});