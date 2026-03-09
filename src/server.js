require('dotenv').config()
const express = require('express')
const { validarCadastro } = require('./middlewares')
const { criarCadastro } = require('./controller')

const app = express()


app.use(express.json())

const PORT = process.env.PORT || 3000


app.get('/cadastros', (req, res) =>{
    res.status(200).json(cadastros)
})

app.post('/cadastros', validarCadastro, criarCadastro)


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})