const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { User, Bus, Booking } = require('../models/associations');

const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.findAll({
    include: [
      { model: User, attributes: ['name', 'email'] },
      { model: Bus, attributes: ['busNumber'] },
    ],
    order: [['id', 'ASC']],
  });
  res.json(bookings);
});

const createBooking = asyncHandler(async (req, res) => {
  const { userId, busId, seatNumber } = req.body;

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError('userId must be a positive integer', 400);
  }
  if (!Number.isInteger(busId) || busId <= 0) {
    throw new AppError('busId must be a positive integer', 400);
  }
  if (!Number.isInteger(seatNumber) || seatNumber <= 0) {
    throw new AppError('seatNumber must be a positive integer', 400);
  }

  const user = await User.findByPk(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const bus = await Bus.findByPk(busId);
  if (!bus) {
    throw new AppError('Bus not found', 404);
  }

  if (seatNumber > bus.totalSeats) {
    throw new AppError('seatNumber exceeds totalSeats', 400);
  }

  const existing = await Booking.findOne({ where: { busId, seatNumber } });
  if (existing) {
    throw new AppError('Seat already booked on this bus', 409);
  }

  const booking = await Booking.create({ userId, busId, seatNumber });
  await bus.decrement('availableSeats');
  res.status(201).json(booking);
});

module.exports = { getBookings, createBooking };
