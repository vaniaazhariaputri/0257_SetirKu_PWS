module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;

  if (err.name === 'SequelizeUniqueConstraintError') {
    status = 409; message = 'Data sudah terdaftar';
  } else if (err.name === 'SequelizeForeignKeyConstraintError') {
    status = 409; message = 'Relasi tidak valid: ID tidak ditemukan atau data masih dipakai';
  } else if (err.type === 'entity.parse.failed') {
    message = 'Format JSON salah';
  }

  if (status === 500) {
    console.error(err);
    message = 'Terjadi kesalahan pada server';
  }
  res.status(status).json({ success: false, message });
};
