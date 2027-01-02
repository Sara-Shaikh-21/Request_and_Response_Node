const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { User, Booking, Bus } = require('../models/associations');

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll({ order: [['id', 'ASC']] });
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

  const user = await User.create({ name: name.trim(), email: email.trim() });
  res.status(201).json(user);
});

const getUserBookings = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('id must be a positive integer', 400);
  }

  const user = await User.findByPk(id);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const bookings = await Booking.findAll({
    where: { userId: id },
    include: [{ model: Bus, attributes: ['busNumber'] }],
    order: [['id', 'ASC']],
  });
  res.json(bookings);
});

module.exports = { getUsers, createUser, getUserBookings };
