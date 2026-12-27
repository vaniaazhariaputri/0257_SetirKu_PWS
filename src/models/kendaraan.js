module.exports = (sequelize, DataTypes) =>
  sequelize.define('Kendaraan', {
    platNomor: { type: DataTypes.STRING, allowNull: false, unique: true },
    merek: { type: DataTypes.STRING, allowNull: false },
    transmisi: { type: DataTypes.ENUM('manual', 'matic'), allowNull: false },
    status: { type: DataTypes.ENUM('tersedia', 'servis'), allowNull: false, defaultValue: 'tersedia' },
  }, { tableName: 'kendaraans' });
