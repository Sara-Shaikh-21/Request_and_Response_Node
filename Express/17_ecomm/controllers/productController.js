const asyncHandler = require('../utils/asyncHandler');
const productService = require('../services/productService');

const getAllProducts = asyncHandler(async (req, res) => {
    res.send(productService.getAllProducts());
});

const addProduct = asyncHandler(async (req, res) => {
    res.send(productService.addProduct(req.body));
});

const getProductById = asyncHandler(async (req, res) => {
    res.send(productService.getProductById(req.params.id));
});

module.exports = {
    getAllProducts,
    addProduct,
    getProductById
};
