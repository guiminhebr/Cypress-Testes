describe('DELETE', () => {

    it('Deletando post', () => {
        cy.request({
            method: 'DELETE',
            url: 'posts/1'
        }).then(response => {
            expect(response.status).to.eq(200)
            expect(r)
        })
    })
})