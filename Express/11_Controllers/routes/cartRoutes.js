const express = require('express');
const router = express.Router();
const { getCartByUserId, addProductToCart } = require('../controllers/cartController');

router.get('/:userId', getCartByUserId);
router.post('/:userId', addProductToCart);

module.exports = router;
