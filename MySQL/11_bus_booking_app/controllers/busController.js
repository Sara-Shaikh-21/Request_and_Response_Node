const { Op } = require('sequelize');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { Bus, Booking, User } = require('../models/associations');

const getBuses = asyncHandler(async (req, res) => {
  const buses = await Bus.findAll({ order: [['id', 'ASC']] });
  res.json(buses);
});

const createBus = asyncHandler(async (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;

  if (typeof busNumber !== 'string' || !busNumber.trim()) {
    throw new AppError('busNumber must be a non-empty string', 400);
  }
  if (!Number.isInteger(totalSeats) || totalSeats <= 0) {
    throw new AppError('totalSeats must be a positive integer', 400);
  }
  if (!Number.isInteger(availableSeats) || availableSeats < 0 || availableSeats > totalSeats) {
    throw new AppError('availableSeats must be between 0 and totalSeats', 400);
  }

  const bus = await Bus.create({
    busNumber: busNumber.trim(),
    totalSeats,
    availableSeats,
  });
  res.status(201).json(bus);
});

const getAvailableBuses = asyncHandler(async (req, res) => {
  const seats = Number(req.params.seats);
  if (!Number.isInteger(seats) || seats < 0) {
    throw new AppError('seats must be a non-negative integer', 400);
  }

  const buses = await Bus.findAll({
    where: { availableSeats: { [Op.gt]: seats } },
    order: [['id', 'ASC']],
  });
  res.json(buses);
});

const getBusBookings = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('id must be a positive integer', 400);
  }

  const bus = await Bus.findByPk(id);
  if (!bus) {
    throw new AppError('Bus not found', 404);
  }

  const bookings = await Booking.findAll({
    where: { busId: id },
    include: [{ model: User, attributes: ['name', 'email'] }],
    order: [['id', 'ASC']],
  });
  res.json(bookings);
});

module.exports = { getBuses, createBus, getAvailableBuses, getBusBookings };
