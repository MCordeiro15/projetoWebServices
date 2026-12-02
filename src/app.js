const express = require('express');
const app = express();

app.use(express.json());

const rotasLivros = require('./routes/livros');
const rotasAutores = require ('./routes/autores');
const rotasCategorias = require ('./routes/categorias');

app.use('/api/livros', rotasLivros);
app.use('/api/autores', rotasAutores);
app.use('/api/categorias', rotasCategorias);

app.get('/', (req, res) => {
    res.json({
        message: 'BookShelf API'
    });
});

module.exports = app;