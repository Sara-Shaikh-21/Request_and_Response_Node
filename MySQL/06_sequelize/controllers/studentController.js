const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Student = require('../models/student');

const getStudents = asyncHandler(async (req, res) => {
  const students = await Student.findAll({ order: [['id', 'ASC']] });
  console.log('[SELECT] Students fetched:', students.length);
  res.json(students);
});

const getStudentById = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid student id', 400);
  }

  const student = await Student.findByPk(id);
  if (!student) {
    throw new AppError(`Student with id ${id} not found`, 404);
  }
  res.json(student);
});

const createStudent = asyncHandler(async (req, res) => {
  const student = await Student.create(req.body);
  console.log('[INSERT] Student created:', student.toJSON());
  res.status(201).json(student);
});

module.exports = { getStudents, getStudentById, createStudent };
