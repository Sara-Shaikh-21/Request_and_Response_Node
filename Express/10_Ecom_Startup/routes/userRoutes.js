const express = require('express');
const router = express.Router();

// GET /users — fetch all users
router.get('/', (req, res) => {
    res.send('Fetching all users');
});

// POST /users — add a new user
router.post('/', (req, res) => {
    res.send('Adding a new user');
});

// GET /users/:id — fetch a user by ID
router.get('/:id', (req, res) => {
    res.send(`Fetching user with ID: ${req.params.id}`);
});

module.exports = router;
