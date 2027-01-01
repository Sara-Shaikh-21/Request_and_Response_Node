const { pool } = require('../db');

async function createBus(busNumber, totalSeats, availableSeats) {
  const [result] = await pool.query(
    'INSERT INTO Buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)',
    [busNumber, totalSeats, availableSeats]
  );
  return { id: result.insertId, busNumber, totalSeats, availableSeats };
}

async function getBusesWithAvailableSeats(seats) {
  const [rows] = await pool.query(
    'SELECT id, busNumber, totalSeats, availableSeats FROM Buses WHERE availableSeats > ? ORDER BY id',
    [seats]
  );
  return rows;
}

module.exports = { createBus, getBusesWithAvailableSeats };
