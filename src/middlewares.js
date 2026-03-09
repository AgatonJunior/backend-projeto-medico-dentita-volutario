function emailValido (email){
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return regex.test(email)
}

function telefoneValido(telefone){
    const regex = /^[0-9]{10,11}$/
    return regex.test(telefone)
}

 function validarCadastro (req, res, next){
    const {nome, email, telefone, mensagem }=req.body

    if(!nome || nome.length <3){
        return res.send(400).json({erro: "Nome é obrigatório, deve conter no minímo 3 caracteres"})
    }
    if(!email || !emailValido){
        return res.status(400).json({erro: "email inválido"})

    }
    if(!telefone || !telefoneValido){
        return res.status(400).json({erro: "telefone inválido"})
    }

    if(mensagem.length < 50){
        return res.status(400).json({erro: "mensagem deve conter no minímo 50 caracteres"})
    }


    next()
}

module.exports = { validarCadastro }