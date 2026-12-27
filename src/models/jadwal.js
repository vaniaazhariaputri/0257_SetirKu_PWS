module.exports = (sequelize, DataTypes) =>
  sequelize.define('Jadwal', {
    tanggal: { type: DataTypes.DATEONLY, allowNull: false },
    jamMulai: { type: DataTypes.TIME, allowNull: false },
    jamSelesai: { type: DataTypes.TIME, allowNull: false },
    status: { type: DataTypes.ENUM('terjadwal', 'selesai', 'batal'), allowNull: false, defaultValue: 'terjadwal' },
    siswaId: { type: DataTypes.INTEGER, allowNull: false },
    instrukturId: { type: DataTypes.INTEGER, allowNull: false },
    kendaraanId: { type: DataTypes.INTEGER, allowNull: false },
  }, { tableName: 'jadwals' });
