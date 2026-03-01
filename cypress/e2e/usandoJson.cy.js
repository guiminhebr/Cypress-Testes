describe('Teste Simplão', () => {
  it('passes', () => {
    cy.fixture('venda.json').then((data) => {
      expect(data.objeto.Status).to.equal('FINALIZADO')
      expect(data.objeto.Itens)
      
    }) 
      
    
  })
})