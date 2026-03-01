const { defineConfig } = require('cypress')

module.exports = defineConfig({
  viewportHeight: 880,
  viewportWidth: 1280,
  e2e: {
    //time out de request padrão
    baseUrl: 'https://jsonplaceholder.typicode.com/',
    requestTimeout: 10000,
    responseTimeout: 10000

  },
})
