const crud = require('./crudController');
const { Kendaraan } = require('../models');

module.exports = crud(Kendaraan, { search: ['platNomor', 'merek', 'transmisi', 'status'] });
