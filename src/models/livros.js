const pool = require('../config/database');

async function obterTodos() {
    const resultado = await pool.query(`
        SELECT 
            livros.id,
            livros.titulo,
            livros.ano_publicacao,
            autores.nome AS autor,
            categorias.nome AS categoria
        FROM livros
        JOIN autores ON livros.autor_id = autores.id
        JOIN categorias ON livros.categoria_id = categorias.id
        ORDER BY livros.id
    `);

    return resultado.rows;
}

async function obterPorId(id) {
    const resultado = await pool.query(
        'SELECT * FROM livros WHERE id = $1',
        [id]
    );

    return resultado.rows[0];
}

async function criar(titulo, ano_publicacao, autor_id, categoria_id) {
    const resultado = await pool.query(
        `INSERT INTO livros (titulo, ano_publicacao, autor_id, categoria_id)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [titulo, ano_publicacao, autor_id, categoria_id]
    );

    return resultado.rows[0];
}

async function atualizar(id, titulo, ano_publicacao, autor_id, categoria_id) {
    const resultado = await pool.query(
        `UPDATE livros
         SET titulo = $1,
             ano_publicacao = $2,
             autor_id = $3,
             categoria_id = $4
         WHERE id = $5
         RETURNING *`,
        [titulo, ano_publicacao, autor_id, categoria_id, id]
    );

    return resultado.rows[0];
}

async function eliminar(id) {
    const resultado = await pool.query(
        `DELETE FROM livros WHERE id = $1 
        RETURNING *`,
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