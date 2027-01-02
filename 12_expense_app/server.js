const express = require('express');
const cors = require('cors');
const path = require('path');

const expenseRoutes = require('./routes/expenseRoutes');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');
const sequelize = require('./models');
const Expense = require('./models/expense');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/expenses', expenseRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Connection to MySQL has been established successfully.');

    await Expense.sync({ force: false });
    console.log('Table "Expenses" is ready.');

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
