const { DataTypes } = require('sequelize');

const sequelize = require('./index');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'Users', key: 'id' },
  },
  busId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'Buses', key: 'id' },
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
