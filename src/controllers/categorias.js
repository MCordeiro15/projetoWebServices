
const modeloCategorias = require('../models/categorias');

async function listarCategorias(req, res) {
    try {
        const categorias = await modeloCategorias.obterTodos();
        res.status(200).json(categorias);
    } catch (error) {
        console.error('Erro ao listar categorias:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function obterCategoriaPorId(req, res) {
    try {
        const id = req.params.id;
        const categoria = await modeloCategorias.obterPorId(id);

        if (!categoria) {
            return res.status(404).json({
                erro: 'Categoria não encontrada'
            });
        }

        res.status(200).json(categoria);
    } catch (error) {
        console.error('Erro ao obter categoria:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function criarCategoria(req, res) {
    try {
        const { nome } = req.body;

        if (!nome || !nome.trim()) {
            return res.status(400).json({
                erro: 'O nome é obrigatório'
            });
        }

        const categoria = await modeloCategorias.criar(nome.trim());
        res.status(201).json(categoria);
    } catch (error) {
        console.error('Erro ao criar categoria:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function atualizarCategoria(req, res) {
    try {
        const id = req.params.id;
        const { nome } = req.body;

        if (!nome || !nome.trim()) {
            return res.status(400).json({
                erro: 'O nome é obrigatório'
            });
        }

        const categoria = await modeloCategorias.atualizar(id, nome.trim());

        if (!categoria) {
            return res.status(404).json({
                erro: 'Categoria não encontrada'
            });
        }

        res.status(200).json(categoria);
    } catch (error) {
        console.error('Erro ao atualizar categoria:', error.message);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

async function eliminarCategoria(req, res) {
    try {
        const id = req.params.id;
        const categoria = await modeloCategorias.eliminar(id);

        if (!categoria) {
            return res.status(404).json({
                erro: 'Categoria não encontrada'
            });
        }

        res.status(200).json({
            mensagem: 'Categoria eliminada com sucesso',
            categoria: categoria
        });
    } catch (error) {
        console.error('Erro ao eliminar categoria:', error.message);

        if (error.code === '23503') {
            return res.status(409).json({
                erro: 'Não é possível eliminar esta categoria porque está associada a livros.'
            });
        }

        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
}

module.exports = {
    listarCategorias,
    obterCategoriaPorId,
    criarCategoria,
    atualizarCategoria,
    eliminarCategoria
};
