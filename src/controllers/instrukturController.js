const crud = require('./crudController');
const { Instruktur } = require('../models');

module.exports = crud(Instruktur, { search: ['nama', 'noHp', 'noSim'] });
