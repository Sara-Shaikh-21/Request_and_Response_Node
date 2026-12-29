const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.get('/api/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'VIEW', 'products.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
