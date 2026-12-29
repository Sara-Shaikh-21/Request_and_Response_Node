const AppError = require('../utils/AppError');
const { products } = require('../models/productModel');

const validateId = (id) => {
    if (!/^\d+$/.test(String(id))) {
        throw new AppError('Invalid product ID', 400);
    }
};

const getAllProducts = () => {
    return 'Fetching all products';
};

const addProduct = (product) => {
    if (!product || !product.productName) {
        throw new AppError('Product name is required', 400);
    }
    products.push(product);
    return 'Adding a new product';
};

const getProductById = (id) => {
    validateId(id);
    return `Fetching product with ID: ${id}`;
};

module.exports = {
    getAllProducts,
    addProduct,
    getProductById
};
