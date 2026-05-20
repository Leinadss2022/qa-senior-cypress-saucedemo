describe("Checkout", () => {
  beforeEach(function () {
    cy.fixture("users").then((users) => {
      cy.wrap(users).as("users");
      cy.login(users.validUser.username, users.validUser.password);
    });
  });

  it("CT-005 - finalizar compra", function () {
    cy.addProductToCart("Sauce Labs Backpack");

    cy.get(".shopping_cart_link").click();
    cy.get("[data-test='checkout']").click();

    cy.get("[data-test='firstName']").type(this.users.checkoutUser.firstName);
    cy.get("[data-test='lastName']").type(this.users.checkoutUser.lastName);
    cy.get("[data-test='postalCode']").type(this.users.checkoutUser.postalCode);

    cy.get("[data-test='continue']").click();
    cy.get("[data-test='finish']").click();

    cy.get("[data-test='complete-header']").should("be.visible");
  });
});