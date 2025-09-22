

const express = require('express');
const router = express.Router();


let revisionCounter = 1;
const products = [];

router.post('/api/products/:id/revisions', (req, res) => {
    const productId = parseInt(req.params.id, 10);
    const product = products.find(p => p.id === productId);

    if(!product){
        return res.status(404).json({msg: 'Product not found'});
    }

    const newRevision = {
        id: revisionCounter++,
        productId,
        number: product.revisions.length + 1,
        status:"Draft"
    };

    revisions.push(newRevision);
    product.revisions.push(newRevision);

    res.status(201).json(newRevision);
});

module.exports = router;