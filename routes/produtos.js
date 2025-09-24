const express = require('express');
const router = express.Router()
const controller = require('../controllers/produtoController');

// Rotas Crud
router.get('/', controller.listarProdutos);
router.get('/:id', controller.obterProduto);
router.post('/', controller.criarProduto);
router.put('/:id', controller.atualizarProduto);
router.delete('/:id', controller.deletarProduto);

module.exports = router;

