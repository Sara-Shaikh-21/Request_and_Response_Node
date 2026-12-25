const express = require('express');
const { logRequest, addRequestId, notFound, errorHandler } = require('./middleware');
const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logRequest);
app.use(addRequestId);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Middleware and Routing API', routes: ['/products'] });
});

app.use('/products', productsRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
