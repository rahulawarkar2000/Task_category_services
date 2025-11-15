module.exports = (sequelize, DataTypes) => {
  const ServicePriceOption = sequelize.define('ServicePriceOption', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    serviceId: { type: DataTypes.INTEGER, allowNull: false },
    duration: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    type: { type: DataTypes.ENUM('Hourly','Weekly','Monthly'), allowNull: false }
  }, {
    tableName: 'service_price_options',
    timestamps: true
  });
  return ServicePriceOption;
};
