const crud = require('./crudController');
const { Paket } = require('../models');

module.exports = crud(Paket, { search: ['nama', 'deskripsi'] });
