const express = require('express');

const app = express();

const PORT = 3000;

app.use(express.json());

const {
    adicionarUsuario,
    listarUsuarios,
    buscarUsuarioPorId,
    atualizarUsuario,
    removerUsuario
} = require('./usuarios');

// POST - cadastrar usuário com validação
app.post('/usuarios', (req, res) => {
    const { nome, email } = req.body;

    // Validação dos campos obrigatórios
    if (!nome || !email) {
        return res.status(400).json({
            error: 'Os campos nome e email são obrigatórios.'
        });
    }

    const novoUsuario = adicionarUsuario(nome, email);

    res.status(201).json({
        data: novoUsuario
    });
});

// GET - listar todos os usuários
app.get('/usuarios', (req, res) => {
    const usuarios = listarUsuarios();

    res.status(200).json(usuarios);
});

// PUT - atualizar usuário
app.put('/usuarios/:id', (req, res) => {
    const id = Number(req.params.id);
    const { nome, email } = req.body;

    const usuarioAtualizado = atualizarUsuario(id, nome, email);

    if (!usuarioAtualizado) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    res.status(200).json(usuarioAtualizado);
});

// DELETE - remover usuário
app.delete('/usuarios/:id', (req, res) => {
    const id = Number(req.params.id);

    const removido = removerUsuario(id);

    if (!removido) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    res.status(200).json({
        mensagem: 'Usuário removido com sucesso'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});