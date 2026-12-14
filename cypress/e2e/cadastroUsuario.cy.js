/// <reference types="cypress"/>

describe('Validar cadastro de usuário', () => {

    it('Campos vazios', () => {
        cy.visit('/register');
        cy.get('#btnRegister').click();
        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo nome deve ser prenchido');
    })

    it('E-mail vazio', () => {
        cy.visit('/register');
        cy.get('#user').type('Leonardo');
        cy.get('#btnRegister').click();
        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo e-mail deve ser prenchido corretamente');
    })

    it('E-mail inválido', () => {
        cy.visit('/register');
        cy.get('#user').type('Leonardo');
        cy.get('#email')
            .clear()
            .type('email-invalido')
            .should('have.value', 'email-invalido');
        cy.get('#btnRegister').click();
        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo e-mail deve ser prenchido corretamente');
    })

    it('Senha vazia', () => {
        cy.visit('/register');
        cy.get('#user').type('Leonardo');
        cy.get('#email').type('leonardo.teste@example.com');
        cy.get('#btnRegister').click();
        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo senha deve ter pelo menos 6 dígitos');
    })

    it('Senha inválida', () => {
        cy.visit('/register');
        cy.get('#user').type('Leonardo');
        cy.get('#email').type('leonardo.teste@example.com');
        cy.get('#password').type('12345');
        cy.get('#btnRegister').click();
        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo senha deve ter pelo menos 6 dígitos');
    })

    it('Cadastro com sucesso', () => {
        const email = `cypress.${Date.now()}@example.com`;

        cy.visit('/register');
        cy.get('#user').type('Cypress');
        cy.get('#email').type(email);
        cy.get('#password').type('Senha123!');
        cy.get('#btnRegister').click();
        cy.location('pathname').should('eq', '/my-account');
        cy.get('.swal2-popup')
            .should('be.visible')
            .and('contain.text', 'Cadastro realizado!')
            .and('contain.text', 'Bem-vindo Cypress');
        cy.get('.swal2-confirm').click();
    })

})