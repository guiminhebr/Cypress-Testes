//tenho um novo post e um post editado (put). crio um post, e depois de criar o post avalio se foi criado com sucesso, no encadeamento
//faça um edit com o put
//a forma que foi montado é muito útil para quando eu gravo uma coisa e necessito editar em seguida
//posso utilizar o proprio id dinamico que criei no post futuramente
describe('PUT', () => {
       it('Edite uma postagem', () => {
        const postId = 1
        const meuPost = {
            title: 'post',
            body:  'Teste da descrição do  post',
            userId: '1'
        }
         const meuPostEdi = {
            title: 'post editadoo',
            body:  'Teste da descrição do  post editado',
            userId: '1'
        }
        cy.request({
            method: 'POST',
            url: '/posts',
            body: meuPost
        }).then(response => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('id', 101)
            cy.request({
                method: 'PUT',
                url: '/posts/1',
                body: meuPostEdi
            }).then(response => {
                expect(response.status).to.eq(200)
                expect(response.body).to.have.property('title', meuPostEdi.title )

            })
        })
    })
    

})