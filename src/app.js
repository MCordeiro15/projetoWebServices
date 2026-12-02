const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const rotasLivros = require('./routes/livros');
const rotasAutores = require ('./routes/autores');
const rotasCategorias = require ('./routes/categorias');

app.use('/api/livros', rotasLivros);
app.use('/api/autores', rotasAutores);
app.use('/api/categorias', rotasCategorias);

app.get('/', (req, res) => {
    res.json({
        message: 'Bibliotech API'
    });
});

module.exports = app;