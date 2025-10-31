const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PurchaseItem = sequelize.define('PurchaseItem', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        quantity: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
        price: { type: DataTypes.DECIMAL(12,2), allowNull: false }
    }, {
        tableName: 'purchase_items'
    });

    return PurchaseItem;
    };