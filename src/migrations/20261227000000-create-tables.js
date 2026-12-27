'use strict';

module.exports = {
  async up(q, DataTypes) {
    await q.createTable('users', {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      nama: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      password: { type: DataTypes.STRING, allowNull: false },
      role: { type: DataTypes.ENUM('admin', 'instruktur'), allowNull: false, defaultValue: 'instruktur' },
      refreshToken: { type: DataTypes.STRING, allowNull: true },
      createdAt: { type: DataTypes.DATE, allowNull: false },
      updatedAt: { type: DataTypes.DATE, allowNull: false },
    });
    await q.createTable('pakets', {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      nama: { type: DataTypes.STRING, allowNull: false },
      harga: { type: DataTypes.INTEGER, allowNull: false },
      jumlahSesi: { type: DataTypes.INTEGER, allowNull: false },
      deskripsi: { type: DataTypes.TEXT, allowNull: true },
      createdAt: { type: DataTypes.DATE, allowNull: false },
      updatedAt: { type: DataTypes.DATE, allowNull: false },
    });
    await q.createTable('instrukturs', {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      nama: { type: DataTypes.STRING, allowNull: false },
      noHp: { type: DataTypes.STRING, allowNull: false },
      noSim: { type: DataTypes.STRING, allowNull: false, unique: true },
      createdAt: { type: DataTypes.DATE, allowNull: false },
      updatedAt: { type: DataTypes.DATE, allowNull: false },
    });
    await q.createTable('kendaraans', {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      platNomor: { type: DataTypes.STRING, allowNull: false, unique: true },
      merek: { type: DataTypes.STRING, allowNull: false },
      transmisi: { type: DataTypes.ENUM('manual', 'matic'), allowNull: false },
      status: { type: DataTypes.ENUM('tersedia', 'servis'), allowNull: false, defaultValue: 'tersedia' },
      createdAt: { type: DataTypes.DATE, allowNull: false },
      updatedAt: { type: DataTypes.DATE, allowNull: false },
    });
    await q.createTable('siswas', {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      nama: { type: DataTypes.STRING, allowNull: false },
      noHp: { type: DataTypes.STRING, allowNull: false },
      alamat: { type: DataTypes.TEXT, allowNull: true },
      paketId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'pakets', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      createdAt: { type: DataTypes.DATE, allowNull: false },
      updatedAt: { type: DataTypes.DATE, allowNull: false },
    });
    await q.createTable('jadwals', {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      tanggal: { type: DataTypes.DATEONLY, allowNull: false },
      jamMulai: { type: DataTypes.TIME, allowNull: false },
      jamSelesai: { type: DataTypes.TIME, allowNull: false },
      status: { type: DataTypes.ENUM('terjadwal', 'selesai', 'batal'), allowNull: false, defaultValue: 'terjadwal' },
      siswaId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'siswas', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      instrukturId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'instrukturs', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      kendaraanId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'kendaraans', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      createdAt: { type: DataTypes.DATE, allowNull: false },
      updatedAt: { type: DataTypes.DATE, allowNull: false },
    });
    await q.createTable('pembayarans', {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      tanggal: { type: DataTypes.DATEONLY, allowNull: false },
      jumlah: { type: DataTypes.INTEGER, allowNull: false },
      metode: { type: DataTypes.ENUM('tunai', 'transfer'), allowNull: false },
      keterangan: { type: DataTypes.STRING, allowNull: true },
      siswaId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'siswas', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      createdAt: { type: DataTypes.DATE, allowNull: false },
      updatedAt: { type: DataTypes.DATE, allowNull: false },
    });
  },
  async down(q) {
    await q.dropTable('pembayarans');
    await q.dropTable('jadwals');
    await q.dropTable('siswas');
    await q.dropTable('kendaraans');
    await q.dropTable('instrukturs');
    await q.dropTable('pakets');
    await q.dropTable('users');
  },
};
