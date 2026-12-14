describe('Login de usuário', () => {
    
    it('Login com sucesso', () => {
            cy.visit('/')
                .get('<div class="logo"><img src="/static/media/logo.ae0f7f9d.png" alt="logotipo"></div>')

            cy.get('#top_header').as('@cab')
                .contains('Login') 
                
            cy.get('#top_header')
                .find('.fa-user')

            cy.get('cab')
                .find('.fa-user')
                
    })
})