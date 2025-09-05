const {retornarUsuarios, adicionarNovoUsuario} = require('../src/gerenciarUsuarios');
const {expect } = require('chai');

describe('Testar as funções de Gestão de Usuarios', ()=> {
    it('Validar que posso adicionar um novo nome de usuário na lista de nomes', ()=>{
        //Adicionar um novo nome da lista
        adicionarNovoUsuario('Judas');

        // Pega o que tem dentro da lista
        const listaDeUsuarios = retornarUsuarios();      

        //Comparo e vejo se o último nome da lista é igual ao que foi adicionado
        // uso o .at(-1) para verifica ro último  item da lista
        expect(listaDeUsuarios.at(-1)).to.equal('Judas');
    });

});