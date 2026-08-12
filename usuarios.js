let usuarios = [
    {
        id: 1,
        nome: "João",
        email: "joao@email.com"
    },
    {
        id: 2,
        nome: "Maria",
        email: "maria@email.com"
    },
    {
        id: 3,
        nome: "Lucas",
        email: "lucas@email.com"
    }
];

let proximoId = 4;

function adicionarUsuario(nome, email) {
    const usuario = {
        id: proximoId,
        nome: nome,
        email: email
    };

    usuarios.push(usuario);
    proximoId++;

    return usuario;
}

function listarUsuarios() {
    return usuarios;
}

function buscarUsuarioPorId(id) {
    return usuarios.find(usuario => usuario.id === id);
}

function atualizarUsuario(id, nome, email) {
    const indice = usuarios.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return null;
    }

    usuarios[indice].nome = nome;
    usuarios[indice].email = email;

    return usuarios[indice];
}

function removerUsuario(id) {
    const indice = usuarios.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return false;
    }

    usuarios.splice(indice, 1);

    return true;
}

module.exports = {
    adicionarUsuario,
    listarUsuarios,
    buscarUsuarioPorId
};