const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Room = sequelize.define('Room', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  description: { type: DataTypes.STRING(255), allowNull: true },
  createdBy: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'rooms', timestamps: true, underscored: true });

module.exports = Room;
