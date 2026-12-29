const productService = require('../services/productService');

const getProductForm = (req, res) => {
    const { filePath } = productService.getProductFormView();
    res.sendFile(filePath);
};

module.exports = {
    getProductForm
};
