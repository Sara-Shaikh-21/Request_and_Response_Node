const express = require('express');
const router = express.Router();
const { getProductForm, addProduct } = require('../controllers/productController');

router.get('/', getProductForm);
router.post('/', addProduct);

module.exports = router;
