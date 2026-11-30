const modeloAutores = require('../models/autores');

async function listarAutores(req, res) {
    try {
        const autores = await modeloAutores.obterTodos();
        res.status(200).json(autores);
    } catch (error) {
        console.error('Erro ao listar autores:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function obterAutorPorId(req, res) {
    try {
        const id = req.params.id;
        const autor = await modeloAutores.obterPorId(id);

        if (!autor) {
            return res.status(404).json({ erro: 'Autor não encontrado' });
        }

        res.status(200).json(autor);
    } catch (error) {
        console.error('Erro ao obter autor:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function criarAutor(req, res) {
    try {
        const { nome } = req.body;

        if (!nome || !nome.trim()) {
            return res.status(400).json({ erro: 'O nome é obrigatório' });
        }

        const autor = await modeloAutores.criar(nome.trim());
        res.status(201).json(autor);
    } catch (error) {
        console.error('Erro ao criar autor:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function atualizarAutor(req, res) {
    try {
        const id = req.params.id;
        const { nome } = req.body;

        if (!nome || !nome.trim()) {
            return res.status(400).json({ erro: 'O nome é obrigatório' });
        }

        const autor = await modeloAutores.atualizar(id, nome.trim());

        if (!autor) {
            return res.status(404).json({ erro: 'Autor não encontrado' });
        }

        res.status(200).json(autor);
    } catch (error) {
        console.error('Erro ao atualizar autor:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function eliminarAutor(req, res) {
    try {
        const id = req.params.id;
        const autor = await modeloAutores.eliminar(id);

        if (!autor) {
            return res.status(404).json({ erro: 'Autor não encontrado' });
        }

        res.status(200).json({
            mensagem: 'Autor eliminado com sucesso',
            autor: autor
        });
    } catch (error) {
        console.error('Erro ao eliminar autor:', error.message);

        if (error.code === '23503') {
            return res.status(409).json ({
                erro: "Não é possível eliminar este autor porque está associado a livros."
            });
        }

        res.status(500).json({ 
            erro: 'Erro interno do servidor' 
        });
    }
}

module.exports = {
    listarAutores,
    obterAutorPorId,
    criarAutor,
    atualizarAutor,
    eliminarAutor
};