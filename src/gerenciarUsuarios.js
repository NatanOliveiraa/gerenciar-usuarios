const usuarios = ['matheus', 'marcos', 'lucas', 'joão'];

function retornarUsuarios(){

    return usuarios;

}

function adicionarNovoUsuario(nome){
    // só posso usar o push quando for uma lista
    usuarios.push(nome);
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario

}