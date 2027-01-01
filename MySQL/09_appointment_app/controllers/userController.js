const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const User = require('../models/user');

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid user id', 400);
  }
  return id;
}

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll({ order: [['id', 'ASC']] });
  console.log('[READ] Users fetched:', users.length);
  res.json(users);
});

const createUser = asyncHandler(async (req, res) => {
  const { name, email, phone, date, time, service } = req.body;

  if (typeof name !== 'string' || !name.trim()) {
    throw new AppError('name is required', 400);
  }
  if (typeof email !== 'string' || !email.trim()) {
    throw new AppError('email is required', 400);
  }

  try {
    const user = await User.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone ? String(phone).trim() : null,
      date: date || null,
      time: time || null,
      service: service ? String(service).trim() : null,
    });
    console.log('[INSERT] User created:', user.toJSON());
    res.status(201).json(user);
  } catch (err) {
    console.error('[INSERT] Failed:', err.message);
    throw err;
  }
});

const deleteUser = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  try {
    const user = await User.findByPk(id);
    if (!user) {
      console.warn(`[DELETE] User with id ${id} not found`);
      throw new AppError(`User with id ${id} not found`, 404);
    }

    await user.destroy();
    console.log(`[DELETE] User with id ${id} deleted`);
    res.json({ message: `User with id ${id} deleted`, id });
  } catch (err) {
    if (!err.isOperational) {
      console.error(`[DELETE] Failed for id ${id}:`, err.message);
    }
    throw err;
  }
});

module.exports = { getUsers, createUser, deleteUser };
