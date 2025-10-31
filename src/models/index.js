const { Sequelize } = require('sequelize');
const config = require('../config/config');


const sequelize = new Sequelize(config.db.database, config.db.username, config.db.password, {
    host: config.db.host,
    dialect: config.db.dialect,
    port: config.db.port,
    logging: config.db.logging ? console.log : false
});


const db = {};


db.Sequelize = Sequelize;
db.sequelize = sequelize;


// models
db.User = require('./user')(sequelize);
db.Product = require('./product')(sequelize);
db.Purchase = require('./purchase')(sequelize);
db.PurchaseItem = require('./purchaseItem')(sequelize);


// relations
// User (1) -> (M) Purchase
db.User.hasMany(db.Purchase, { foreignKey: 'userId' });
db.Purchase.belongsTo(db.User, { foreignKey: 'userId' });


// Purchase (1) -> (M) PurchaseItem
db.Purchase.hasMany(db.PurchaseItem, { foreignKey: 'purchaseId', as: 'items' });
db.PurchaseItem.belongsTo(db.Purchase, { foreignKey: 'purchaseId' });


// Product (1) -> (M) PurchaseItem
db.Product.hasMany(db.PurchaseItem, { foreignKey: 'productId' });
db.PurchaseItem.belongsTo(db.Product, { foreignKey: 'productId' });


module.exports = db;