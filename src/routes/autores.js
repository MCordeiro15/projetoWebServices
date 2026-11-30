const express = require('express');
const router = express.Router();
const controladorAutores = require('../controllers/autores');

router.get('/', controladorAutores.listarAutores);
router.get('/:id', controladorAutores.obterAutorPorId);
router.post('/', controladorAutores.criarAutor);
router.put('/:id', controladorAutores.atualizarAutor);
router.delete('/:id', controladorAutores.eliminarAutor);

module.exports = router;