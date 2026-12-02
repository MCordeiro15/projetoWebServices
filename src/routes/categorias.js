const express = require('express');
const router = express.Router();
const controladorCategorias = require('../controllers/categorias');

router.get('/', controladorCategorias.listarCategorias);
router.get('/:id', controladorCategorias.obterCategoriaPorId);
router.post('/', controladorCategorias.criarCategoria);
router.put('/:id', controladorCategorias.atualizarCategoria);
router.delete('/:id', controladorCategorias.eliminarCategoria);

module.exports = router;