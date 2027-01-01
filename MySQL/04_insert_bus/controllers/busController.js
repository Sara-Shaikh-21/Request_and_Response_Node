const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const busModel = require('../models/busModel');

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
    const bus = await busModel.createBus(busNumber.trim(), totalSeats, availableSeats);
    console.log('[INSERT] Bus created:', bus);
    res.status(201).json(bus);
  } catch (err) {
    console.error('[INSERT] Failed:', err.message);
    throw err;
  }
});

const getAvailableBuses = asyncHandler(async (req, res) => {
  const seats = Number(req.params.seats);
  if (!Number.isInteger(seats) || seats < 0) {
    throw new AppError('seats must be a non-negative integer', 400);
  }

  const buses = await busModel.getBusesWithAvailableSeats(seats);
  res.json(buses);
});

module.exports = { createBus, getAvailableBuses };
