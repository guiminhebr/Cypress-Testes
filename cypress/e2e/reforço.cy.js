describe('Massa de Testes', () => {
  it('Get de todos os posts', () => {
    cy.request({
      method: 'GET',
      url: '/posts'
    }).then(response => {
      expect(response.status).to.eq(200)
    })
  })
  it('GET de apenas um post', () => {
    cy.request({
      method: 'GET',
      url: 'posts/1'
    }).then(response => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property("id")
       expect(response.body).to.have.property("id", 1)
    })
  })
  it('POST de um post', () => {
    const meuBody = {
      title: 'meu primeiro post',
      body: 'teste',
      userId: '1'
    }
    cy.request({
      method: 'POST',
      url: '/posts',
      body: meuBody
    }).then(response => {
      expect(response.status).to.eq(201)
      expect(response.body).to.have.property("id", 101)
    })
  })
  it('DELETE de um post', () => {
    cy.request({
      method: 'DELETE',
      url: "/posts/1"
    }).then(response => {
      expect(response.status).to.eq(200)
    })
  })
  it('UPDATE  de um post', () => {
    const meuBodyEditado = {
      title: 'body Editado',
      body: 'AAAAAAA',
      userId: '1',
      id: '1'
    }
    cy.request({
      method: 'PUT',
      url: 'posts/1',
      body: meuBodyEditado
    }).then(response => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property("title", "body Editado")
      expect(response.body).to.have.property("body", "AAAAAAA" )
      expect(response.body).to.have.property('userId', "1")
      expect(response.body).to.have.property('id', 1)
    })
  })

  })
