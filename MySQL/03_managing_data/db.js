require('dotenv').config();

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'managing_data_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function testConnection() {
  const [rows] = await pool.query('SELECT 1 AS connected');
  return rows[0].connected === 1;
}

async function closePool() {
  await pool.end();
}

module.exports = { pool, testConnection, closePool };
