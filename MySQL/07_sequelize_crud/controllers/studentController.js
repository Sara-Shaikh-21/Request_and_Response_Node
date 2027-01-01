const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Student = require('../models/student');

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid student id', 400);
  }
  return id;
}

function validateBody(body, requireAll) {
  const fields = {};

  if (body.name !== undefined) {
    if (typeof body.name !== 'string' || !body.name.trim()) {
      throw new AppError('name must be a non-empty string', 400);
    }
    fields.name = body.name.trim();
  } else if (requireAll) {
    throw new AppError('name is required', 400);
  }

  if (body.email !== undefined) {
    if (typeof body.email !== 'string' || !body.email.trim()) {
      throw new AppError('email must be a non-empty string', 400);
    }
    fields.email = body.email.trim();
  } else if (requireAll) {
    throw new AppError('email is required', 400);
  }

  if (body.age !== undefined) {
    if (!Number.isInteger(body.age) || body.age < 0) {
      throw new AppError('age must be a non-negative integer', 400);
    }
    fields.age = body.age;
  } else if (requireAll) {
    throw new AppError('age is required', 400);
  }

  return fields;
}

const getStudents = asyncHandler(async (req, res) => {
  const students = await Student.findAll({ order: [['id', 'ASC']] });
  console.log('[READ] findAll returned', students.length, 'student(s)');
  res.json(students);
});

const getStudentById = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const student = await Student.findByPk(id);
  if (!student) {
    throw new AppError(`Student with id ${id} not found`, 404);
  }
  console.log('[READ] findByPk returned:', student.toJSON());
  res.json(student);
});

const createStudent = asyncHandler(async (req, res) => {
  const { name, email, age } = validateBody(req.body, true);

  try {
    const student = await Student.create({ name, email, age });
    console.log('[INSERT] Student created:', student.toJSON());
    res.status(201).json(student);
  } catch (err) {
    console.error('[INSERT] Failed:', err.message);
    throw err;
  }
});

const updateStudent = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const fields = validateBody(req.body, false);
  if (Object.keys(fields).length === 0) {
    throw new AppError('name, email or age is required', 400);
  }

  try {
    const student = await Student.findByPk(id);
    if (!student) {
      console.warn(`[UPDATE] Student with id ${id} not found`);
      throw new AppError(`Student with id ${id} not found`, 404);
    }

    await student.update(fields);
    console.log('[UPDATE] Student updated:', student.toJSON());
    res.json(student);
  } catch (err) {
    if (!err.isOperational) {
      console.error(`[UPDATE] Failed for id ${id}:`, err.message);
    }
    throw err;
  }
});

const deleteStudent = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  try {
    const student = await Student.findByPk(id);
    if (!student) {
      console.warn(`[DELETE] Student with id ${id} not found`);
      throw new AppError(`Student with id ${id} not found`, 404);
    }

    await student.destroy();
    console.log(`[DELETE] Student with id ${id} deleted`);
    res.json({ message: `Student with id ${id} deleted`, id });
  } catch (err) {
    if (!err.isOperational) {
      console.error(`[DELETE] Failed for id ${id}:`, err.message);
    }
    throw err;
  }
});

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
