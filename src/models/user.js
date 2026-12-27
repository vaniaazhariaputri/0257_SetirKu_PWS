module.exports = (sequelize, DataTypes) =>
  sequelize.define('User', {
    nama: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('admin', 'instruktur'), allowNull: false, defaultValue: 'instruktur' },
    refreshToken: { type: DataTypes.STRING, allowNull: true },
  }, { tableName: 'users' });
