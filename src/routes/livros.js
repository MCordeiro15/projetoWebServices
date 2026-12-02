const express = require('express');
const router = express.Router();
const autenticarToken = require('../middleware/autenticacao');

const controladorLivros = require('../controllers/livros');

router.get('/', autenticarToken, controladorLivros.listarLivros);
router.get('/:id', controladorLivros.obterLivroPorId);
router.post('/', controladorLivros.criarLivro);
router.put('/:id', controladorLivros.atualizarLivro)
router.delete('/:id', controladorLivros.eliminarLivro)

module.exports = router;