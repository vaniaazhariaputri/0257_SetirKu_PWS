const { Op } = require('sequelize');

const notFound = () => Object.assign(new Error('Data tidak ditemukan'), { status: 404 });

// Fungsi CRUDS yang dipakai bersama oleh semua entitas
module.exports = (Model, { search = [], include = [], beforeSave } = {}) => {
  const cari = async (id) => {
    if (!/^\d{1,9}$/.test(id)) throw notFound();
    const item = await Model.findByPk(id, { include });
    if (!item) throw notFound();
    return item;
  };

  return {
    // GET /?search=kata&page=1&limit=10
    getAll: async (req, res) => {
      const page = Math.min(Math.max(parseInt(req.query.page) || 1, 1), 100000);
      const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
      const kata = String(req.query.search || '').trim();
      const where = kata
        ? { [Op.or]: search.map((kolom) =>
            Model.sequelize.where(
              Model.sequelize.cast(Model.sequelize.col(`${Model.name}.${kolom}`), 'text'),
              { [Op.iLike]: `%${kata}%` }
            )) }
        : {};
      const { rows, count } = await Model.findAndCountAll({
        where, include, limit, offset: (page - 1) * limit, order: [['id', 'ASC']], distinct: true,
      });
      res.json({ success: true, data: rows, pagination: { page, limit, total: count } });
    },

    getById: async (req, res) => {
      res.json({ success: true, data: await cari(req.params.id) });
    },

    create: async (req, res) => {
      if (beforeSave) await beforeSave(req.body);
      const item = await Model.create(req.body);
      res.status(201).json({ success: true, data: item });
    },

    update: async (req, res) => {
      const item = await cari(req.params.id);
      if (beforeSave) await beforeSave({ ...item.get({ plain: true }), ...req.body }, item.id);
      await item.update(req.body);
      res.json({ success: true, data: await cari(req.params.id) });
    },

    remove: async (req, res) => {
      const item = await cari(req.params.id);
      await item.destroy();
      res.json({ success: true, message: 'Data berhasil dihapus' });
    },
  };
};
