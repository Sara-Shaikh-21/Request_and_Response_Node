const express = require('express');

const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');
const sequelize = require('./models');
const { User, Bus, Booking } = require('./models/associations');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use('/users', userRoutes);
app.use('/buses', busRoutes);
app.use('/bookings', bookingRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Connection to MySQL has been established successfully.');

    await sequelize.sync({ force: false });
    console.log('Models synced with foreign keys: Users, Buses, Bookings.');

    const server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    const shutdown = () => {
      server.close(async () => {
        await sequelize.close();
        console.log('Sequelize connection closed. Server stopped.');
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('Failed to start:', err.message);
    await sequelize.close();
    process.exit(1);
  }
}

start();
