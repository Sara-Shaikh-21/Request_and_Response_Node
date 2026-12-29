const express = require('express');
const router = express.Router();
const { getProductForm } = require('../controllers/productController');

router.get('/', getProductForm);

module.exports = router;
