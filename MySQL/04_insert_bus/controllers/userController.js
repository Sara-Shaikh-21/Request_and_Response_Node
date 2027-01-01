const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const userModel = require('../models/userModel');

const getUsers = asyncHandler(async (req, res) => {
  const users = await userModel.getUsers();
  res.json(users);
});

const createUser = asyncHandler(async (req, res) => {
  const { name, email } = req.body;

  if (typeof name !== 'string' || !name.trim()) {
    throw new AppError('name must be a non-empty string', 400);
  }
  if (typeof email !== 'string' || !email.trim()) {
    throw new AppError('email must be a non-empty string', 400);
  }

  try {
    const user = await userModel.createUser(name.trim(), email.trim());
    console.log('[INSERT] User created:', user);
    res.status(201).json(user);
  } catch (err) {
    console.error('[INSERT] Failed:', err.message);
    throw err;
  }
});

module.exports = { getUsers, createUser };
