const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const User = require('../models/user');

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll({ order: [['id', 'ASC']] });
  console.log('[READ] findAll Users:', users.length);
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
    const user = await User.create({ name: name.trim(), email: email.trim() });
    console.log('[INSERT] User created:', user.toJSON());
    res.status(201).json(user);
  } catch (err) {
    console.error('[INSERT] User failed:', err.message);
    throw err;
  }
});

module.exports = { getUsers, createUser };
