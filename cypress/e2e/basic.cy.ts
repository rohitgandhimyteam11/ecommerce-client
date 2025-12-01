/// <reference types="cypress" />

describe("E-commerce App Basic Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Home page loads and displays products", () => {
    cy.get("main").within(() => {
      cy.get("img").should("have.length.greaterThan", 0);
      cy.get("h2").first().should("exist");
    });
  });

  it("Can navigate to Product Detail page", () => {
    cy.get("main").within(() => {
      cy.get("a").first().click();
    });
    cy.url().should("include", "/product/");
    cy.get("h2").should("exist");
    cy.get("button").contains("Add to MyCart").should("exist");
  });

  it("Footer displays cart summary", () => {
    cy.get("footer").within(() => {
      cy.contains("Items in cart:");
      cy.contains("Total value:");
    });
  });

  it("Add product to cart updates footer", () => {
    cy.get("main a").first().click();
    cy.get("button").contains("Add to MyCart").click();
    cy.get("footer").within(() => {
      cy.contains("Items in cart: 1");
    });
  });
});
