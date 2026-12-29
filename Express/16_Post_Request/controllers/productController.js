const productService = require('../services/productService');

const getProductForm = (req, res) => {
    const { filePath } = productService.getProductFormView();
    res.sendFile(filePath);
};

const addProduct = (req, res) => {
    const product = productService.addProduct(req.body);
    res.json(product);
};

module.exports = {
    getProductForm,
    addProduct
};
