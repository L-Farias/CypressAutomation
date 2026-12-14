//// <reference types="cypress" />

describe('Interações', () => {
    it('Preencher o campo de e-mail', () => {
        cy.visit('/');

        cy.get('input[name="EMAIL"]')
            .clear()
            .type('leo_bloch@hotmail.com')
            .should('have.value', 'leo_bloch@hotmail.com');
    });
});