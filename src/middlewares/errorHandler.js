const logger = require('../utils/logger');

module.exports = (err, req, res, next) => {
    logger.error(err.stack || err.toString());
    const status = err.status || 500;
    res.status(status).json({ message: err.message || 'Internal error' });
};