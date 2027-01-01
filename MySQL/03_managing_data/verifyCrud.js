const userModel = require('./models/userModel');
const { testConnection, closePool } = require('./db');

async function verifyCrud() {
  await testConnection();

  const created = await userModel.createUser('Virat Kohli', 'virat.kohli@example.com');
  console.log('[INSERT] Created user:', created);

  const affectedRows = await userModel.updateUser(created.id, {
    name: 'King Kohli',
    email: 'king.kohli@example.com',
  });
  console.log('[UPDATE] Updated user:', { id: created.id, affectedRows });

  const updated = await userModel.getUserById(created.id);
  console.log('[UPDATE] Current user:', updated);

  const deletedRows = await userModel.deleteUser(created.id);
  console.log('[DELETE] Deleted user:', { id: created.id, affectedRows: deletedRows });
}

verifyCrud()
  .catch((err) => {
    console.error('CRUD verification failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closePool();
  });
