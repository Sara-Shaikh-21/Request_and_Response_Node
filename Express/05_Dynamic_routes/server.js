const express = require('express');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get('/welcome/:username', (req, res) => {
  const { username } = req.params;
  const role = req.query.role || 'Guest';

  res.type('text/plain').send(`Welcome ${username}, your role is ${role}`);
});

app.all('*', (req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
