const sequelize = require('./models');
const Student = require('./models/student');

async function runCrudOperations() {
  await sequelize.authenticate();
  await Student.sync({ force: false });

  const student = await Student.create({
    name: 'MS Dhoni',
    email: 'dhoni@example.com',
    age: 42,
  });
  console.log('[INSERT] Created:', student.toJSON());

  const allStudents = await Student.findAll({ order: [['id', 'ASC']] });
  console.log('[READ] findAll:', allStudents.map((s) => s.toJSON()));

  const found = await Student.findByPk(student.id);
  console.log('[READ] findByPk:', found ? found.toJSON() : null);

  await found.update({
    name: 'Captain Cool',
    email: 'captaincool@example.com',
  });
  console.log('[UPDATE] Updated:', found.toJSON());

  await found.destroy();
  console.log('[DELETE] Deleted student id:', student.id);

  const remaining = await Student.findAll();
  console.log('[READ] Remaining students:', remaining.map((s) => s.toJSON()));
}

runCrudOperations()
  .catch((err) => {
    console.error('CRUD operation failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sequelize.close();
  });
