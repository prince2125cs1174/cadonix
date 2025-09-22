const express = require('express');
const router = express.Router();

router.get('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id, 10);
    const product = products.find(p => p.id === productId);

    if(!product){
        return res.status(404).json({msg: 'Product not found'});
    }

    const productRevisions = product.revisions || [];
    res.json({ ...product, revisions: productRevisions  });
});

module.exports = router;