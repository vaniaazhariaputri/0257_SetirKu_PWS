const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/config').development;

const sequelize = new Sequelize(config.database, config.username, config.password, config);
const load = (factory) => factory(sequelize, DataTypes);

const db = {
  sequelize,
  User: load(require('./user')),
  Paket: load(require('./paket')),
  Siswa: load(require('./siswa')),
  Instruktur: load(require('./instruktur')),
  Kendaraan: load(require('./kendaraan')),
  Jadwal: load(require('./jadwal')),
  Pembayaran: load(require('./pembayaran')),
};

// Relasi one-to-many
const relasi = (induk, anak, foreignKey, asInduk, asAnak) => {
  induk.hasMany(anak, { foreignKey, as: asAnak });
  anak.belongsTo(induk, { foreignKey, as: asInduk });
};
relasi(db.Paket, db.Siswa, 'paketId', 'paket', 'siswa');
relasi(db.Siswa, db.Jadwal, 'siswaId', 'siswa', 'jadwal');
relasi(db.Instruktur, db.Jadwal, 'instrukturId', 'instruktur', 'jadwal');
relasi(db.Kendaraan, db.Jadwal, 'kendaraanId', 'kendaraan', 'jadwal');
relasi(db.Siswa, db.Pembayaran, 'siswaId', 'siswa', 'pembayaran');

module.exports = db;
