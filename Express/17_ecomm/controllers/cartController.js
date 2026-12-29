const asyncHandler = require('../utils/asyncHandler');
const cartService = require('../services/cartService');

const getCartForUser = asyncHandler(async (req, res) => {
    res.send(cartService.getCartForUser(req.params.userId));
});

const addProductToCart = asyncHandler(async (req, res) => {
    res.send(cartService.addProductToCart(req.params.userId, req.body));
});

module.exports = {
    getCartForUser,
    addProductToCart
};
