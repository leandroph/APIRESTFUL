const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const produtosRoutes = require('./routes/produtos');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// middleware globais
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

//Rotas
app.use('/produtos', produtosRoutes);

// Middleware de erro
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})