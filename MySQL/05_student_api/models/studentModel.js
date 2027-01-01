const { pool } = require('../db');

async function getStudents() {
  const [rows] = await pool.query('SELECT id, name, email, age FROM students ORDER BY id');
  return rows;
}

async function getStudentById(id) {
  const [rows] = await pool.query('SELECT id, name, email, age FROM students WHERE id = ?', [id]);
  return rows[0] || null;
}

async function getStudentByEmail(email) {
  const [rows] = await pool.query('SELECT id, name, email, age FROM students WHERE email = ?', [email]);
  return rows[0] || null;
}

async function createStudent(name, email, age) {
  const [result] = await pool.query(
    'INSERT INTO students (name, email, age) VALUES (?, ?, ?)',
    [name, email, age]
  );
  return { id: result.insertId, name, email, age };
}

async function updateStudent(id, fields) {
  const columns = [];
  const values = [];

  if (fields.name !== undefined) {
    columns.push('name = ?');
    values.push(fields.name);
  }
  if (fields.email !== undefined) {
    columns.push('email = ?');
    values.push(fields.email);
  }
  if (fields.age !== undefined) {
    columns.push('age = ?');
    values.push(fields.age);
  }
  if (columns.length === 0) {
    return 0;
  }

  values.push(id);
  const [result] = await pool.query(
    `UPDATE students SET ${columns.join(', ')} WHERE id = ?`,
    values
  );
  return result.affectedRows;
}

async function deleteStudent(id) {
  const [result] = await pool.query('DELETE FROM students WHERE id = ?', [id]);
  return result.affectedRows;
}

module.exports = {
  getStudents,
  getStudentById,
  getStudentByEmail,
  createStudent,
  updateStudent,
  deleteStudent,
};
