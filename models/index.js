const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Category = require('./category')(sequelize, Sequelize.DataTypes);
db.Service = require('./service')(sequelize, Sequelize.DataTypes);
db.ServicePriceOption = require('./servicePriceOption')(sequelize, Sequelize.DataTypes);

// Associations
db.Category.hasMany(db.Service, { foreignKey: 'categoryId', onDelete: 'CASCADE' });
db.Service.belongsTo(db.Category, { foreignKey: 'categoryId' });

db.Service.hasMany(db.ServicePriceOption, { foreignKey: 'serviceId', onDelete: 'CASCADE' });
db.ServicePriceOption.belongsTo(db.Service, { foreignKey: 'serviceId' });

module.exports = db;
