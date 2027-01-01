const { pool } = require('../db');

async function getUsers() {
  const [rows] = await pool.query('SELECT id, name, email FROM users ORDER BY id');
  return rows;
}

async function getUserById(id) {
  const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id = ?', [id]);
  return rows[0] || null;
}

async function createUser(name, email) {
  const [result] = await pool.query(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email]
  );
  return { id: result.insertId, name, email };
}

async function updateUser(id, fields) {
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
  if (columns.length === 0) {
    return 0;
  }

  values.push(id);
  const [result] = await pool.query(
    `UPDATE users SET ${columns.join(', ')} WHERE id = ?`,
    values
  );
  return result.affectedRows;
}

async function deleteUser(id) {
  const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows;
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
