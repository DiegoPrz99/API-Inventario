const jwt = require('jsonwebtoken');
const config = require('../config/config');
const db = require('../models');

module.exports = async function (req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Falta el encabezado de autorización.' });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Falta el token' });

    try {
        const payload = jwt.verify(token, config.jwt.secret);
        const user = await db.User.findByPk(payload.id);
        if (!user) return res.status(401).json({ message: 'Usuario con token no válido' });
        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Token no válido', error: err.message });
    }
};