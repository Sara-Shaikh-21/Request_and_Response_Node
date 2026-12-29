const getCartByUserId = (req, res) => {
    res.send(`Fetching cart for user with ID: ${req.params.userId}`);
};

const addProductToCart = (req, res) => {
    res.send(`Adding product to cart for user with ID: ${req.params.userId}`);
};

module.exports = {
    getCartByUserId,
    addProductToCart
};
