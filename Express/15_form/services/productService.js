const path = require('path');
const { productForm } = require('../models/productModel');

const getProductFormView = () => {
    return {
        filePath: path.join(__dirname, '..', 'view', productForm.viewName),
        form: productForm
    };
};

module.exports = {
    getProductFormView
};
