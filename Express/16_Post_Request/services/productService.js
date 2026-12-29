const path = require('path');
const { productForm, products } = require('../models/productModel');

const getProductFormView = () => {
    return {
        filePath: path.join(__dirname, '..', 'view', productForm.viewName),
        form: productForm
    };
};

const addProduct = (productData) => {
    console.log(productData);
    products.push(productData);
    return productData;
};

module.exports = {
    getProductFormView,
    addProduct
};
