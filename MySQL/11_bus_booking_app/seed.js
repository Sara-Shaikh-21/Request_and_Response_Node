const sequelize = require('./models');
const { User, Bus, Booking } = require('./models/associations');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    console.log('Tables recreated with foreign keys.');

    const john = await User.create({ name: 'John Doe', email: 'john@example.com' });
    const jane = await User.create({ name: 'Jane Smith', email: 'jane@example.com' });

    const bus1 = await Bus.create({ busNumber: 'MH12AB1234', totalSeats: 40, availableSeats: 30 });
    const bus2 = await Bus.create({ busNumber: 'MH12CD5678', totalSeats: 50, availableSeats: 50 });

    await Booking.bulkCreate([
      { userId: john.id, busId: bus1.id, seatNumber: 10 },
      { userId: john.id, busId: bus2.id, seatNumber: 5 },
      { userId: jane.id, busId: bus1.id, seatNumber: 11 },
    ]);

    await bus1.decrement('availableSeats', { by: 2 });
    await bus2.decrement('availableSeats', { by: 1 });

    const bookings = await Booking.findAll({
      include: [
        { model: User, attributes: ['name', 'email'] },
        { model: Bus, attributes: ['busNumber'] },
      ],
      order: [['id', 'ASC']],
    });
    console.log('Sample bookings:', JSON.stringify(bookings, null, 2));
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await sequelize.close();
  }
}

seed();
