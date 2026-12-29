const AppError = require('../utils/AppError');
const { carts } = require('../models/cartModel');

const validateUserId = (userId) => {
    if (!/^\d+$/.test(String(userId))) {
        throw new AppError('Invalid user ID', 400);
    }
};

const getCartForUser = (userId) => {
    validateUserId(userId);
    return `Fetching cart for user with ID: ${userId}`;
};

const addProductToCart = (userId, product) => {
    validateUserId(userId);
    if (!product || !product.productId) {
        throw new AppError('Product ID is required', 400);
    }
    if (!carts[userId]) {
        carts[userId] = [];
    }
    carts[userId].push(product);
    return `Adding product to cart for user with ID: ${userId}`;
};

module.exports = {
    getCartForUser,
    addProductToCart
};
