describe("Login", () => {
  beforeEach(() => {
    cy.fixture("users").as("users");
  });

  it("CT-001 - login válido", function () {
    cy.login(this.users.validUser.username, this.users.validUser.password);

    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("contain", "Products");
  });

  it("CT-002 - login inválido", function () {
    cy.login(this.users.invalidUser.username, this.users.invalidUser.password);

    cy.get("[data-test='error']").should("be.visible");
  });
});