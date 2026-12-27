module.exports = (sequelize, DataTypes) =>
  sequelize.define('Siswa', {
    nama: { type: DataTypes.STRING, allowNull: false },
    noHp: { type: DataTypes.STRING, allowNull: false },
    alamat: { type: DataTypes.TEXT, allowNull: true },
    paketId: { type: DataTypes.INTEGER, allowNull: false },
  }, { tableName: 'siswas' });
