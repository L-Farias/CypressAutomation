/// <reference types="cypress"/>

const user_data_valid = require('../fixtures/desafio_valid.json')
const user_data_invalid = require('../fixtures/desafio_invalid')

describe('Cadastro de usuário', () =>{
    
    it('Validar campo nome vazio', () =>{
        cy.visit('/')
            .get('.header-logo')

        cy.get('.fa-lock')
            .click()
            .get('#user')
            .should('be.visible')

        cy.get('#btnRegister')
            .click()

        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo nome deve ser prenchido')
    })

    it('Validar campo e-mail vazio', () => {
        cy.visit('/')
            .get('.header-logo')

        cy.get('.fa-lock')
            .click()
            
        cy.get('#user')
            .should('be.visible')
            .type(user_data_valid.nome)

        cy.get('#btnRegister')
            .click()

        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo e-mail deve ser prenchido corretamente')
    })

    it('Validar campo e-mail inválido', () => {
        cy.visit('/')
            .get('.header-logo')

        cy.get('.fa-lock')
            .click()
            
        cy.get('#user')
            .should('be.visible')
            .type(user_data_valid.nome)

        cy.get('#email')
            .should('be.visible')
            .type(user_data_invalid.email)

        cy.get('#btnRegister')
            .click()

        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo e-mail deve ser prenchido corretamente')
    })

    it('Validar campo senha inválida', () => {
        cy.visit('/')
            .get('.header-logo')

        cy.get('.fa-lock')
            .click()
            
        cy.get('#user')
            .should('be.visible')
            .type(user_data_valid.nome)

        cy.get('#email')
            .should('be.visible')
            .type(user_data_valid.email)

        cy.get('#password')
            .should('be.visible')
            .type(user_data_invalid.senha)

        cy.get('#btnRegister')
            .click()

        cy.get('#errorMessageFirstName')
            .should('have.text', 'O campo senha deve ter pelo menos 6 dígitos')
    })

    it('Cadastro realizado com sucesso', () => {
        cy.visit('/')
            .get('.header-logo')

        cy.get('.fa-lock')
            .click()
            
        cy.get('#user')
            .should('be.visible')
            .type(user_data_valid.nome)


        cy.get('#email')
            .should('be.visible')
            .type(user_data_valid.email)

        cy.get('#password')
            .should('be.visible')
            .type(user_data_valid.senha)

        cy.get('#btnRegister')
            .click()

        cy.location('pathname')
            .should('eq', '/my-account')

        cy.get('.swal2-popup')
            .should('be.visible')
            .and('contain.text', 'Cadastro realizado!')
            .and('contain.text', `Bem-vindo Leonardo Bloch`)

        cy.get('.swal2-confirm')
            .click()
    })

})