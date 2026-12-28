const express = require('express');
const router = express.Router();
const students = require('../data/students');

// GET /students — list all students
router.get('/', (req, res) => {
  const names = students.map((s) => s.name).join(', ');
  res.send(`Students: ${names}`);
});

// GET /students/:id — fetch a single student by dynamic id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (student) {
    res.send(`Student: ${student.name}`);
  } else {
    res.status(404).send('Student not found');
  }
});

module.exports = router;
