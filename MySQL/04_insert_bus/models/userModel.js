const { pool } = require('../db');

async function getUsers() {
  const [rows] = await pool.query('SELECT id, name, email FROM Users ORDER BY id');
  return rows;
}

async function createUser(name, email) {
  const [result] = await pool.query(
    'INSERT INTO Users (name, email) VALUES (?, ?)',
    [name, email]
  );
  return { id: result.insertId, name, email };
}

module.exports = { getUsers, createUser };
