const cek = {
  string: (v) => typeof v === 'string' && v.trim() !== '' && v.length <= 255,
  email: (v) => typeof v === 'string' && /^\S+@\S+\.\S+$/.test(v),
  password: (v) => typeof v === 'string' && v.length >= 8 && v.length <= 72,
  integer: (v) => Number.isInteger(v) && v > 0 && v <= 2147483647,
  date: (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v))
    && new Date(v).toISOString().startsWith(v),
  time: (v) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v),
};

// partial = true untuk update (tidak semua field harus dikirim)
module.exports = (schema, partial = false) => (req, res, next) => {
  const body = req.body || {};
  const data = {};
  const errors = [];

  for (const [field, [tipe, wajib, pilihan]] of Object.entries(schema)) {
    const v = body[field];
    if (v === undefined) {
      if (wajib && !partial) errors.push(`${field} wajib diisi`);
      continue;
    }
    if (v === null && !wajib) data[field] = null;
    else if (!cek[tipe](v)) errors.push(`${field} tidak valid`);
    else if (pilihan && !pilihan.includes(v)) errors.push(`${field} harus salah satu dari: ${pilihan.join(', ')}`);
    else data[field] = v;
  }

  if (!errors.length && !Object.keys(data).length) errors.push('Tidak ada data yang dikirim');
  if (errors.length) return res.status(400).json({ success: false, message: 'Validasi gagal', errors });

  req.body = data; // hanya field yang diizinkan yang diteruskan
  next();
};
