const crud = require('./crudController');
const { Pembayaran, Siswa } = require('../models');

module.exports = crud(Pembayaran, {
  search: ['tanggal', 'metode', 'keterangan'],
  include: [{ model: Siswa, as: 'siswa' }],
});
