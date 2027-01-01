const sequelize = require('./models');
const Student = require('./models/student');

async function syncDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Connection to MySQL has been established successfully.');

    await Student.sync({ force: false });
    console.log('Table "students" has been created or already exists.');

    const [tables] = await sequelize.query('SHOW TABLES');
    console.log('Tables in database:', tables);
  } catch (err) {
    console.error('Unable to connect or create table:', err.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

syncDatabase();
