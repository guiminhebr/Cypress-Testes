describe('GET da rota de /posts', () => {
  it('Retorna Posts',  () => {
    cy.request({
      method: 'GET',
      url: '/posts'
    }).then(response => {
      expect(response.status).to.eq(200)
      expect(response.body).to.be.an('array')
      expect(response.body).to.have.length.of.at.least(1)

    })
  })
  it('Retorna apenas um Post', () => {
    cy.request({
      method: 'GET',
      url: '/posts/1'
    }).then(response => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('userId')
      expect(response.body).to.have.property('id', 1)
      expect(response.body).to.have.property('title')
      expect(response.body).to.have.property('body')
    })
  })
  //uma request que falha (404) e que queremos validar, temos que utilizar um atributo especifico failOnStatusCode: false
  it('Retorna erro 404 ao pesquisar um post que não existe', () => {
    cy.request({
      method: 'GET',
      url: '/posts/999',
      failOnStatusCode: false
    }).then(response => {
      expect(response.status).to.eq(404)
    })
  })
  


})