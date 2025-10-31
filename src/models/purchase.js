const { DataTypes } = require('sequelize');


module.exports = (sequelize) => {
    const Purchase = sequelize.define('Purchase', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
        total: { type: DataTypes.DECIMAL(12,2), allowNull: false, defaultValue: 0 }
    }, {
        tableName: 'purchases'
    });


    return Purchase;
};