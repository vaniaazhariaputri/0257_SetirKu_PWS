module.exports = (sequelize, DataTypes) =>
  sequelize.define('Pembayaran', {
    tanggal: { type: DataTypes.DATEONLY, allowNull: false },
    jumlah: { type: DataTypes.INTEGER, allowNull: false },
    metode: { type: DataTypes.ENUM('tunai', 'transfer'), allowNull: false },
    keterangan: { type: DataTypes.STRING, allowNull: true },
    siswaId: { type: DataTypes.INTEGER, allowNull: false },
  }, { tableName: 'pembayarans' });
