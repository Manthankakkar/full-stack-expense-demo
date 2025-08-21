const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Download = sequelize.define('download', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  fileName: { type: DataTypes.STRING, allowNull: false },
  fileUrl: { type: DataTypes.TEXT, allowNull: false },
}, { timestamps: true });

module.exports = Download;
