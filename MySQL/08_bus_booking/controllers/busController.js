const { Op } = require('sequelize');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Bus = require('../models/bus');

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

  try {
    const bus = await Bus.create({
      busNumber: busNumber.trim(),
      totalSeats,
      availableSeats,
    });
    console.log('[INSERT] Bus created:', bus.toJSON());
    res.status(201).json(bus);
  } catch (err) {
    console.error('[INSERT] Bus failed:', err.message);
    throw err;
  }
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
  console.log(`[READ] Buses with availableSeats > ${seats}:`, buses.length);
  res.json(buses);
});

module.exports = { createBus, getAvailableBuses };
