const express = require('express');
const router = express.Router();
const courses = require('../data/courses');

// GET /courses — list all courses
router.get('/', (req, res) => {
  const names = courses.map((c) => c.name).join(', ');
  res.send(`Courses: ${names}`);
});

// GET /courses/:id — fetch a single course by dynamic id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const course = courses.find((c) => c.id === id);

  if (course) {
    res.send(`Course: ${course.name}, Description: ${course.description}`);
  } else {
    res.status(404).send('Course not found');
  }
});

module.exports = router;
