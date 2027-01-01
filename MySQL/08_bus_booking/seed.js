const { Op } = require('sequelize');
const sequelize = require('./models');
const User = require('./models/user');
const Bus = require('./models/bus');
const Booking = require('./models/booking');
const Payment = require('./models/payment');

const sampleUsers = [
  { name: 'Aarav Sharma', email: 'aarav.sharma@example.com' },
  { name: 'Priya Patel', email: 'priya.patel@example.com' },
  { name: 'Rohan Verma', email: 'rohan.verma@example.com' },
];

const sampleBuses = [
  { busNumber: 'MH-01-AB-1234', totalSeats: 40, availableSeats: 25 },
  { busNumber: 'MH-02-CD-5678', totalSeats: 30, availableSeats: 8 },
];

async function insertSampleData() {
  await sequelize.authenticate();
  await Promise.all([User.sync(), Bus.sync(), Booking.sync(), Payment.sync()]);
  console.log('[SYNC] Users, Buses, Bookings, Payments tables are ready.');

  for (const data of sampleUsers) {
    const existing = await User.findOne({ where: { email: data.email } });
    if (existing) {
      console.log('[INSERT] User already exists, skipping:', existing.toJSON());
    } else {
      const user = await User.create(data);
      console.log('[INSERT] User created:', user.toJSON());
    }
  }

  for (const data of sampleBuses) {
    const existing = await Bus.findOne({ where: { busNumber: data.busNumber } });
    if (existing) {
      console.log('[INSERT] Bus already exists, skipping:', existing.toJSON());
    } else {
      const bus = await Bus.create(data);
      console.log('[INSERT] Bus created:', bus.toJSON());
    }
  }

  const users = await User.findAll({ order: [['id', 'ASC']] });
  console.log('[QUERY] findAll Users:', users.map((u) => u.toJSON()));

  const availableBuses = await Bus.findAll({
    where: { availableSeats: { [Op.gt]: 10 } },
    order: [['id', 'ASC']],
  });
  console.log('[QUERY] Buses with availableSeats > 10:', availableBuses.map((b) => b.toJSON()));
}

insertSampleData()
  .catch((err) => {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sequelize.close();
  });
