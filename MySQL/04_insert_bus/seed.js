const { pool, testConnection, closePool } = require('./db');

const sampleData = [
  {
    table: 'Users',
    columns: 'id, name, email',
    rows: [
      [1, 'Aarav Sharma', 'aarav.sharma@example.com'],
      [2, 'Priya Patel', 'priya.patel@example.com'],
      [3, 'Rohan Verma', 'rohan.verma@example.com'],
      [4, 'Meera Nair', 'meera.nair@example.com'],
    ],
  },
  {
    table: 'Buses',
    columns: 'id, busNumber, totalSeats, availableSeats',
    rows: [
      [1, 'MH-01-AB-1234', 40, 25],
      [2, 'MH-02-CD-5678', 30, 8],
      [3, 'DL-03-EF-9012', 50, 32],
      [4, 'KA-04-GH-3456', 25, 15],
    ],
  },
  {
    table: 'Bookings',
    columns: 'id, seatNumber',
    rows: [
      [1, 12],
      [2, 18],
      [3, 7],
      [4, 22],
    ],
  },
  {
    table: 'Payments',
    columns: 'id, amountPaid, paymentStatus',
    rows: [
      [1, 450.00, 'Success'],
      [2, 450.00, 'Pending'],
      [3, 600.00, 'Success'],
      [4, 300.00, 'Failed'],
    ],
  },
];

async function seed() {
  await testConnection();

  for (const { table, columns, rows } of sampleData) {
    const placeholders = rows.map(() => `(${rows[0].map(() => '?').join(', ')})`).join(', ');
    const values = rows.flat();
    const [result] = await pool.query(
      `INSERT IGNORE INTO ${table} (${columns}) VALUES ${placeholders}`,
      values
    );
    console.log(`[INSERT] ${table}: ${result.affectedRows} row(s) added`);
  }

  const [users] = await pool.query('SELECT id, name, email FROM Users ORDER BY id');
  console.log('[QUERY] All users:', users);

  const [buses] = await pool.query(
    'SELECT id, busNumber, totalSeats, availableSeats FROM Buses WHERE availableSeats > 10 ORDER BY id'
  );
  console.log('[QUERY] Buses with more than 10 available seats:', buses);
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closePool();
  });
