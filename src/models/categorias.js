
const pool = require('../config/database');

async function obterTodos() {
    const resultado = await pool.query(
        'SELECT * FROM categorias ORDER BY id'
    );

    return resultado.rows;
}

async function obterPorId(id) {
    const resultado = await pool.query(
        'SELECT * FROM categorias WHERE id = $1',
        [id]
    );

    return resultado.rows[0];
}

async function criar(nome) {
    const resultado = await pool.query(
        'INSERT INTO categorias (nome) VALUES ($1) RETURNING *',
        [nome]
    );

    return resultado.rows[0];
}

async function atualizar(id, nome) {
    const resultado = await pool.query(
        'UPDATE categorias SET nome = $1 WHERE id = $2 RETURNING *',
        [nome, id]
    );

    return resultado.rows[0];
}

async function eliminar(id) {
    const resultado = await pool.query(
        'DELETE FROM categorias WHERE id = $1 RETURNING *',
        [id]
    );

    return resultado.rows[0];
}

module.exports = {
    obterTodos,
    obterPorId,
    criar,
    atualizar,
    eliminar
};
