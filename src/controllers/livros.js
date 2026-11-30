const modeloLivros = require('../models/livros');

async function listarLivros(req, res) {
    try {
        const livros = await modeloLivros.obterTodos();

        res.status(200).json(livros);
    } catch (error) {
        console.error('Erro ao listar livros:', error.message);

        res.status(500).json({
            erro: 'Erro interno do servidor'
        });
    }
}

async function obterLivroPorId(req, res) {
    try {
        const id = req.params.id;
        const livro = await modeloLivros.obterPorId(id);

        if (!livro) {
            return res.status(404).json({
                erro: 'Livro não encontrado'
            });
        }

        res.status(200).json(livro);
    } catch (error) {
        console.error('Erro ao obter livro:', error.message);

        res.status(500).json({
            erro: 'Erro interno do servidor'
        });
    }
}

async function criarLivro(req, res) {
    try {
        const { titulo, ano_publicacao, autor_id, categoria_id } = req.body;

        const livro = await modeloLivros.criar(
            titulo,
            ano_publicacao,
            autor_id,
            categoria_id
        );

        res.status(201).json(livro);
    } catch (error) {
        console.error('Erro ao criar livro:', error.message);

        res.status(500).json({
            erro: 'Erro interno do servidor'
        });
    }
}

async function atualizarLivro(req, res) {
    try {
        const id = req.params.id;
        const { titulo, ano_publicacao, autor_id, categoria_id } = req.body;

        const livro = await modeloLivros.atualizar(
            id,
            titulo,
            ano_publicacao,
            autor_id,
            categoria_id
        );

        if (!livro) {
            return res.status(404).json({
                erro: 'Livro não encontrado'
            });
        }

        res.status(200).json(livro);
    } catch (error) {
        console.error('Erro ao atualizar livro:', error.message);

        res.status(500).json({
            erro: 'Erro interno do servidor'
        });
    }
}

async function eliminarLivro(req, res) {
    try {
        const id = req.params.id;

        const livro = await modeloLivros.eliminar(id);

        if (!livro) {
            return res.status(404).json ({
                erro: 'Livro não encontrado'
            });
        }

            res.status(200).json({
                mensagem: 'Livro eliminado com sucesso',
                livro: livro
            });
        } catch (error) {
            console.log ('Erro ao eliminar livro: ', error.message)

            res.status(500).json({
                erro: 'Erro interno do servidor'
        
        });
    }
}

module.exports = {
    listarLivros,
    obterLivroPorId,
    criarLivro,
    atualizarLivro,
    eliminarLivro
};