const { app, db } = require('./app');
const config = require('./config/config');
const logger = require('./utils/logger');


(async () => {
    try {
        await db.sequelize.authenticate();
        // change to { force: true } ONLY for local development to reset db
        await db.sequelize.sync({ alter: true });
        logger.info('Database connected and synced');

        const port = config.port;
        app.listen(port, () => logger.info(`Server running on port ${port}`));
    } catch (err) {
        logger.error('Unable to start server', err);
        process.exit(1);
    }
})();