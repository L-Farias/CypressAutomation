describe('Get Text', () => {
    it('Obter o texto de um elemento', () => {
        cy.visit('/');
        cy.get('.header-logo');

        cy.get('.form-control')
            .type('leo_bloch@hotmail.com{enter}');
    });

    it('Click', () => {
        cy.visit('/');
        cy.get('.header-logo');

        cy.get('.fa-user')
            .click();
    });


    it('Select', () => {
        cy.visit('/');
        cy.get('.header-logo');

        cy.get('.footer_one_widget')
            .contains('Checkout View One')
            .click();

        cy.get('#materialUnchecked')
            .check()
            .uncheck()

        cy.get('#css')
            .check()
    });
});