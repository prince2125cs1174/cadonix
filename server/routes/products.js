const express = require('express');
const router = express.Router();

router.get('/api/products', (req, res) => {
    res.json(products);
});

module.exports = router;