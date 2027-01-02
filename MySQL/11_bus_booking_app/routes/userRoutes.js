const express = require('express');
const { getUsers, createUser, getUserBookings } = require('../controllers/userController');

const router = express.Router();

router.get('/', getUsers);
router.post('/', createUser);
router.get('/:id/bookings', getUserBookings);

module.exports = router;
