const { DataTypes } = require('sequelize');

const sequelize = require('./index');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  seatNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'Bookings',
  timestamps: false,
});

module.exports = Booking;
