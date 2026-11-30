require('dotenv').config();

const app = require('./app');
const pool = require('./config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await pool.query('SELECT NOW()');
        console.log('Ligação à base de dados estabelecida!');

        app.listen(PORT, () => {
            console.log(`Servidor a correr em http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao ligar à base de dados:', error.message);
    }
}

startServer();