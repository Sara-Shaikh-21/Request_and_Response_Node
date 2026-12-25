const express = require('express');

const router = express.Router();

let products = [
  { id: '1', name: 'Keyboard', category: 'electronics', price: 49.99 },
  { id: '2', name: 'Notebook', category: 'stationery', price: 4.5 }
];

router.use((req, res, next) => {
  res.setHeader('X-Route', 'products');
  next();
});

const validateProductId = (req, res, next) => {
  const product = products.find((item) => item.id === req.params.productId);
  if (!product) {
    const err = new Error(`Product ${req.params.productId} not found`);
    err.status = 404;
    return next(err);
  }
  req.product = product;
  next();
};

const validateProductBody = (req, res, next) => {
  const { name, category, price } = req.body || {};
  if (!name || !category || typeof price !== 'number') {
    const err = new Error('name, category and numeric price are required');
    err.status = 400;
    return next(err);
  }
  next();
};

router.get('/', (req, res) => {
  const { category, search } = req.query;
  let result = products;
  if (category) {
    result = result.filter((item) => item.category === category);
  }
  if (search) {
    result = result.filter((item) => item.name.toLowerCase().includes(String(search).toLowerCase()));
  }
  res.json(result);
});

router.post('/', validateProductBody, (req, res) => {
  const product = { id: String(products.length + 1), ...req.body };
  products.push(product);
  res.status(201).json(product);
});

router.get('/:productId', validateProductId, (req, res) => {
  res.json(req.product);
});

router.delete('/:productId', validateProductId, (req, res) => {
  products = products.filter((item) => item.id !== req.product.id);
  res.status(204).end();
});

module.exports = router;
