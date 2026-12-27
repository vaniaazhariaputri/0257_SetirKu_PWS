module.exports = (sequelize, DataTypes) =>
  sequelize.define('Paket', {
    nama: { type: DataTypes.STRING, allowNull: false },
    harga: { type: DataTypes.INTEGER, allowNull: false },
    jumlahSesi: { type: DataTypes.INTEGER, allowNull: false },
    deskripsi: { type: DataTypes.TEXT, allowNull: true },
  }, { tableName: 'pakets' });
