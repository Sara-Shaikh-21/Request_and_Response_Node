const express = require('express');
const productsRouter = require('./routes/products');
const categoriesRouter = require('./routes/categories');

const app = express();
const PORT = 4000;

app.use((req, res, next) => {
  console.log(`${req.method} request made to ${req.url}`);
  next();
});

app.use('/products', productsRouter);
app.use('/categories', categoriesRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
