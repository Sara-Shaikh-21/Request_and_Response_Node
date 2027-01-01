const express = require('express');

const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');
const { testConnection, closePool } = require('./db');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use('/users', userRoutes);
app.use('/buses', busRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function start() {
  try {
    await testConnection();
    console.log('Connected to MySQL database.');

    const server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    const shutdown = () => {
      server.close(async () => {
        await closePool();
        console.log('MySQL pool closed. Server stopped.');
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('Failed to connect to MySQL:', err.message);
    await closePool();
    process.exit(1);
  }
}

start();
