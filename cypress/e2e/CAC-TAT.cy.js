describe('Central de Atendimento ao Cliente TAT', () => {
  beforeEach(() => {
    cy.visit('cypress-do-zero-a-nuvem/src/index.html')
  })

  it('verifica o título da aplicação', () => {
    cy.title() // pega titulo da pagina
    .should('eq', 'Central de Atendimento ao Cliente TAT')  // utilizando o titulo da pagina compara seu conteudo com a segunda string
  })
  it('preenche os campos obrigatórios e envia o formulário', () => {
    cy.get('[name="firstName"]').type('Guilherme')
    cy.get('[name="lastName"]').type('Manoel')
    cy.get(':nth-child(2) > :nth-child(1) > [name="email"]').type('Guilherme.comanini@hotmail.com')
    cy.get('[name="open-text-area"]').type('Problema com o Software travando', {delay: 0})
    cy.get('.button').click()
    cy.get('.success > strong').should('be.visible')
  })
  it('exibe mensagem de erro ao submeter o formulário com um email com formatação inválida', () => {
    cy.get('[name="firstName"]').type('Guilherme')
    cy.get('[name="lastName"]').type('Manoel')
    cy.get(':nth-child(2) > :nth-child(1) > [name="email"]').type('Guilhermecomanifghyut.com')
    cy.get('[name="open-text-area"]').type('Problema com o Software travando', {delay: 0})
    cy.get('.button').click()
    cy.get('.error > strong').should('be.visible')
  })
  it('exibe mensagem de erro quando o telefone se torna obrigatório mas não é preenchido antes do envio do formulário', ()=> {
    cy.get('#check > [name="phone"]').check()
    cy.get('[name="firstName"]').type('Guilherme')
    cy.get('[name="lastName"]').type('Manoel')
    cy.get(':nth-child(2) > :nth-child(1) > [name="email"]').type('Guilherme.comanini@hotmail.com')
    cy.get('[name="open-text-area"]').type('Problema com o Software travando', {delay: 0})
    cy.get('.button').click()
    cy.get('.error > strong').should('be.visible')
  })
  it('preenche e limpa os campos nome, sobrenome, email e telefone', () => {
    cy.get('[name="firstName"]').as('nome').type('Guilherme').should('have.value', 'Guilherme')
    cy.get('[name="lastName"]').as('sobrenome').type('Manoel').should('have.value', 'Manoel')
    cy.get(':nth-child(2) > :nth-child(1) > [name="email"]').as('email').type('Guilherme.comanini@hotmail.com').should('have.value', 'Guilherme.comanini@hotmail.com')
    cy.get('[name="open-text-area"]').as('Informe').type('Problema com o Software travando', {delay: 0}).should('have.value', 'Problema com o Software travando')
    cy.get('@nome').clear().should('have.value', '')
    cy.get('@sobrenome').clear().should('have.value', '')
    cy.get('@email').clear().should('have.value', '')
    cy.get('@Informe').clear().should('have.value','')
   
  })
  it('exibe mensagem de erro ao submeter o formulário sem preencher os campos obrigatórios', ()=>{
    cy.get('.button').click()
    cy.get('.error > strong').should('be.visible')
  })
  

})