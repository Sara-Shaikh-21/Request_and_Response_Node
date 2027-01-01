const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const userModel = require('../models/userModel');

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid user id', 400);
  }
  return id;
}

function validateBody(body, requireAll) {
  const fields = {};

  if (body.name !== undefined) {
    if (typeof body.name !== 'string' || !body.name.trim()) {
      throw new AppError('name must be a non-empty string', 400);
    }
    fields.name = body.name.trim();
  } else if (requireAll) {
    throw new AppError('name is required', 400);
  }

  if (body.email !== undefined) {
    if (typeof body.email !== 'string' || !body.email.trim()) {
      throw new AppError('email must be a non-empty string', 400);
    }
    fields.email = body.email.trim();
  } else if (requireAll) {
    throw new AppError('email is required', 400);
  }

  return fields;
}

const getUsers = asyncHandler(async (req, res) => {
  const users = await userModel.getUsers();
  res.json(users);
});

const getUserById = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const user = await userModel.getUserById(id);
  if (!user) {
    throw new AppError(`User with id ${id} not found`, 404);
  }
  res.json(user);
});

const createUser = asyncHandler(async (req, res) => {
  const { name, email } = validateBody(req.body, true);

  try {
    const user = await userModel.createUser(name, email);
    console.log('[INSERT] User created:', user);
    res.status(201).json(user);
  } catch (err) {
    console.error('[INSERT] Failed:', err.message);
    throw err;
  }
});

const updateUser = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const fields = validateBody(req.body, false);
  if (Object.keys(fields).length === 0) {
    throw new AppError('name or email is required', 400);
  }

  try {
    const existing = await userModel.getUserById(id);
    if (!existing) {
      console.warn(`[UPDATE] User with id ${id} not found`);
      throw new AppError(`User with id ${id} not found`, 404);
    }

    const affectedRows = await userModel.updateUser(id, fields);
    const user = await userModel.getUserById(id);
    console.log('[UPDATE] User updated:', { id, changes: fields, affectedRows });
    res.json(user);
  } catch (err) {
    if (!err.isOperational) {
      console.error(`[UPDATE] Failed for id ${id}:`, err.message);
    }
    throw err;
  }
});

const deleteUser = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  try {
    const affectedRows = await userModel.deleteUser(id);
    if (affectedRows === 0) {
      console.warn(`[DELETE] User with id ${id} not found`);
      throw new AppError(`User with id ${id} not found`, 404);
    }

    console.log(`[DELETE] User with id ${id} deleted`);
    res.json({ message: `User with id ${id} deleted`, id });
  } catch (err) {
    if (!err.isOperational) {
      console.error(`[DELETE] Failed for id ${id}:`, err.message);
    }
    throw err;
  }
});

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
