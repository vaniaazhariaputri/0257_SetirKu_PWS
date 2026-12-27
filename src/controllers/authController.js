const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { User } = require('../models');

const hash = (token) => crypto.createHash('sha256').update(token).digest('hex');

// Buat access token (15 menit) dan refresh token (7 hari)
const buatToken = async (user) => {
  const accessToken = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ id: user.id, jti: crypto.randomUUID() }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
  await user.update({ refreshToken: hash(refreshToken) });
  return { accessToken, refreshToken };
};

exports.register = async (req, res) => {
  const { nama, password } = req.body;
  const email = req.body.email.toLowerCase();
  // Akun baru selalu instruktur; admin dibuat lewat seeder
  const user = await User.create({ nama, email, password: await bcrypt.hash(password, 10), role: 'instruktur' });
  res.status(201).json({ success: true, data: { id: user.id, nama, email, role: user.role } });
};

exports.login = async (req, res) => {
  const user = await User.findOne({ where: { email: req.body.email.toLowerCase() } });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ success: false, message: 'Email atau password salah' });
  }
  res.json({ success: true, data: await buatToken(user) });
};

exports.refresh = async (req, res) => {
  const { refreshToken } = req.body;
  let payload;
  try {
    payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    return res.status(401).json({ success: false, message: 'Refresh token tidak valid' });
  }
  const user = await User.findByPk(payload.id);
  if (!user || user.refreshToken !== hash(refreshToken)) {
    return res.status(401).json({ success: false, message: 'Refresh token tidak berlaku' });
  }
  res.json({ success: true, data: await buatToken(user) });
};

exports.logout = async (req, res) => {
  await User.update({ refreshToken: null }, { where: { id: req.user.id } });
  res.json({ success: true, message: 'Logout berhasil' });
};
