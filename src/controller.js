const cadastros = []
let proximoId = 1 
 const criarCadastro = (req, res) =>{
    const {nome, email, telefone, mensagem} = req.body

    const novoCadastro = {
        id: proximoId ++,
        nome, email, telefone, 
        mensagem: mensagem || null
        
    }

    cadastros.push(novoCadastro)

    res.status(201).json({mensagem: `cadastro enviado com sucesso`, cadastros:novoCadastro })}

    const getCadastros = () => cadastros

    module.exports = {criarCadastro,getCadastros }
    