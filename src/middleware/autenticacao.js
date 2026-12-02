function autenticarToken(req, res, next) {
    const token = req.headers.authorization;

    if (token !== `Bearer ${process.env.API_TOKEN}`) {
        return res.status(401).json({
            erro: 'Não autorizado'
        });
    }

    next();
}

module.exports = autenticarToken;