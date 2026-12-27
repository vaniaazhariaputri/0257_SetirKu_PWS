const { Op } = require('sequelize');
const crud = require('./crudController');
const { Jadwal, Siswa, Instruktur, Kendaraan } = require('../models');

const gagal = (status, message) => Object.assign(new Error(message), { status });

// Aturan bisnis: jam harus logis dan tidak boleh bentrok
const cekJadwal = async (data, id = 0) => {
  if (data.jamSelesai.slice(0, 5) <= data.jamMulai.slice(0, 5)) {
    throw gagal(400, 'jamSelesai harus setelah jamMulai');
  }
  if (data.status === 'batal') return;

  const bentrok = await Jadwal.findOne({
    where: {
      id: { [Op.ne]: id },
      tanggal: data.tanggal,
      status: { [Op.ne]: 'batal' },
      jamMulai: { [Op.lt]: data.jamSelesai },
      jamSelesai: { [Op.gt]: data.jamMulai },
      [Op.or]: [
        { siswaId: data.siswaId },
        { instrukturId: data.instrukturId },
        { kendaraanId: data.kendaraanId },
      ],
    },
  });
  if (bentrok) throw gagal(409, 'Jadwal bentrok dengan siswa, instruktur, atau kendaraan lain');
};

module.exports = crud(Jadwal, {
  search: ['tanggal', 'status'],
  include: [
    { model: Siswa, as: 'siswa' },
    { model: Instruktur, as: 'instruktur' },
    { model: Kendaraan, as: 'kendaraan' },
  ],
  beforeSave: cekJadwal,
});
