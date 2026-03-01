describe('POST', () => {
    it('Crie uma nova postagem', () => {
        cy.request({
            method: 'POST',
            url: '/posts',
            body: {
                title: 'Primeiro post',
                body:  'Teste da descrição do primeiro post',
                userId: '1'
            }
        }).then(response => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('id', 101)

        })
    })
    //invés de mockar os dados podemos criar um objeto. há bibliotecas externas que podem preencher o objeto a cada requisição..
    it('Crie uma nova postagem usando objeto', () => {
        const meuPost = {
            title: 'Primeiro post',
            body:  'Teste da descrição do primeiro post',
            userId: '1'
        }
        cy.request({
            method: 'POST',
            url: '/posts',
            body: meuPost
        }).then(response => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('id', 101)
        })
    })
    

})