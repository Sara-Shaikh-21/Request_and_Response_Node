const studentModel = require('./models/studentModel');
const { testConnection, closePool } = require('./db');

async function insertOrGet(name, email, age) {
  try {
    const student = await studentModel.createStudent(name, email, age);
    console.log('[INSERT] Student created:', student);
    return student;
  } catch (err) {
    if (err.code !== 'ER_DUP_ENTRY') {
      console.error('[INSERT] Failed:', err.message);
      throw err;
    }
    const existing = await studentModel.getStudentByEmail(email);
    console.log('[INSERT] Student already exists, reusing:', existing);
    return existing;
  }
}

async function runOperations() {
  await testConnection();

  const dhoni = await insertOrGet('MS Dhoni', 'dhoni@example.com', 42);
  const virat = await insertOrGet('Virat Kohli', 'virat.kohli@example.com', 35);

  const affectedRows = await studentModel.updateStudent(dhoni.id, {
    name: 'Captain Cool',
    email: 'captaincool@example.com',
  });
  const updated = await studentModel.getStudentById(dhoni.id);
  console.log('[UPDATE] Student updated:', { id: dhoni.id, affectedRows, student: updated });

  const deletedRows = await studentModel.deleteStudent(virat.id);
  console.log('[DELETE] Student deleted:', { id: virat.id, affectedRows: deletedRows });

  const students = await studentModel.getStudents();
  console.log('[SELECT] All students after deletion:', students);
}

runOperations()
  .catch((err) => {
    console.error('Operations failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closePool();
  });
