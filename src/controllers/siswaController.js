const crud = require('./crudController');
const { Siswa, Paket } = require('../models');

module.exports = crud(Siswa, {
  search: ['nama', 'noHp', 'alamat'],
  include: [{ model: Paket, as: 'paket' }],
});
