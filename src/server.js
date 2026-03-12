require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { validarCadastro } = require('./middlewares')
const { criarCadastro, getCadastros } = require('./controller')


const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())



app.get('/cadastros', (req, res) =>{
    res.status(200).json(getCadastros)
})

app.post('/cadastros', validarCadastro, criarCadastro)


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})