let produtos = require('../data/produtos');

exports.listarProdutos = (req, res) => {
    res.json(produtos);
};

exports.obterProduto = (req, res, next) => {
    const id = parseInt(req.params.id);
    const produto = produto.find(p => p.id === id);
    if (!produto) return next(new Error('Produto não Encontrado'));
    res.json(produto);
};

exports.criarProduto = (req, res, next) => {
    const {nome, preco} = req.body;
    if (!nome || !preco === undefined){
        return next(new Error('Nomes preço são obrigatórios'));
    }

    const novoProduto = {
        id: produtos.length + 1,
        nome,
        preco
    };

    produtos.push(novoProduto)
    res.status(201).json(novoProduto);
};

exports.atualizarProduto = (req, res, next) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) return next(new Error('Produto não Encontrado'));

    const { nome, preco} = req.body;
    if (!nome || !produto === undefined){
        return next(new Error('Nome e preço são obrigatórios'));
    }

    produtos[index] = {id, nome, preco};
    res.json(produtos[index]);
};

exports.deletarProduto = (req, res, next) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) return next(new Error('Produto não encontrado'));

    produtos = produtos.filter(p => p.id !== id);
    res.status(204).send();
};