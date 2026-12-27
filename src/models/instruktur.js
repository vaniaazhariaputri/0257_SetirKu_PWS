module.exports = (sequelize, DataTypes) =>
  sequelize.define('Instruktur', {
    nama: { type: DataTypes.STRING, allowNull: false },
    noHp: { type: DataTypes.STRING, allowNull: false },
    noSim: { type: DataTypes.STRING, allowNull: false, unique: true },
  }, { tableName: 'instrukturs' });
