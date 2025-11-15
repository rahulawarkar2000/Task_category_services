module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define('Service', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.ENUM('Normal','VIP'), allowNull: false, defaultValue: 'Normal' }
  }, {
    tableName: 'services',
    timestamps: true
  });
  return Service;
};
