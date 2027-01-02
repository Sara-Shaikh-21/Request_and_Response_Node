const express = require('express');
const { getBuses, createBus, getAvailableBuses, getBusBookings } = require('../controllers/busController');

const router = express.Router();

router.get('/', getBuses);
router.post('/', createBus);
router.get('/available/:seats', getAvailableBuses);
router.get('/:id/bookings', getBusBookings);

module.exports = router;
