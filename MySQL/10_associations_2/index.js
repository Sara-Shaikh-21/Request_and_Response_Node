const sequelize = require('./models');
const Student = require('./models/student');
const Course = require('./models/course');

Student.belongsToMany(Course, { through: 'StudentCourses' });
Course.belongsToMany(Student, { through: 'StudentCourses' });

async function run() {
  try {
    await sequelize.authenticate();
    console.log('Connection to MySQL has been established successfully.');

    await sequelize.sync({ force: true });
    console.log('Tables synced: Students, Courses, StudentCourses.');

    const alice = await Student.create({ name: 'Alice', email: 'alice@example.com' });
    const bob = await Student.create({ name: 'Bob', email: 'bob@example.com' });

    const math = await Course.create({ name: 'Mathematics', description: 'Numbers and equations' });
    const science = await Course.create({ name: 'Science', description: 'Physics and chemistry' });
    const history = await Course.create({ name: 'History', description: 'World history' });

    await alice.addCourse(math);
    await alice.addCourse(science);
    await bob.addCourse(math);
    await bob.addCourse(history);

    const students = await Student.findAll({
      include: {
        model: Course,
        through: { attributes: [] },
      },
    });

    console.log('Students with courses:');
    console.log(JSON.stringify(students, null, 2));

    const courses = await Course.findAll({
      include: {
        model: Student,
        through: { attributes: [] },
      },
    });

    console.log('Courses with students:');
    console.log(JSON.stringify(courses, null, 2));

    const junctionRows = await sequelize.query('SELECT * FROM StudentCourses');
    console.log('StudentCourses junction table:');
    console.log(JSON.stringify(junctionRows[0], null, 2));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await sequelize.close();
  }
}

run();
