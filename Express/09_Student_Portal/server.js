const express = require('express');

const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON bodies (useful once you add POST/PUT endpoints)
app.use(express.json());

// 1) Home Route
app.get('/', (req, res) => {
    res.send('Welcome to the Student & Course Portal API!');
});

// 2) Modular routes mounted under their base paths
app.use('/students', studentRoutes);
app.use('/courses', courseRoutes);

// 3) Custom 404 handler — MUST come after all routes
app.use((req, res) => {
    res.status(404).send('Page not found');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
