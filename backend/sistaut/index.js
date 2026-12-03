
const express = require("express")
const app = express()

const consign = require('consign');

const serverip = 'localhost'
const port = 3000

consign()
    .include('./config/password.js')
    .include('./config/middlewares.js')
    .include('./api')
    .include('./config/routes.js')
    .into(app)

app.listen(port, serverip, () => {
    console.log('Back-End do SistAut Executando...')
})
