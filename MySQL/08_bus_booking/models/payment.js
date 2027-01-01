const { DataTypes } = require('sequelize');

const sequelize = require('./index');

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  amountPaid: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  paymentStatus: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
}, {
  tableName: 'Payments',
  timestamps: false,
});

module.exports = Payment;
