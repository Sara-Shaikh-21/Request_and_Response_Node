# Many-to-Many Association (Students & Courses)

This example demonstrates a Sequelize many-to-many (`belongsToMany`) association between `Student` and `Course` using a junction table (`StudentCourses`).

## Setup

1. Create the database:
   ```sql
   source create_database.sql;
   ```
   Or run the SQL manually: `CREATE DATABASE IF NOT EXISTS associations_db;`
2. Copy `.env.example` to `.env` and set your MySQL credentials.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run:
   ```bash
   npm start
   ```

## What it does

- Defines `Student` and `Course` models.
- Associates them with `Student.belongsToMany(Course, { through: 'StudentCourses' })` and the inverse.
- Syncs tables, inserts sample students/courses, and populates the junction table via `addCourse`.
- Queries and prints students-with-courses, courses-with-students, and the raw `StudentCourses` rows (for Workbench verification).
