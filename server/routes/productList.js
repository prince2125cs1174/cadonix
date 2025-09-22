const express = require('express');
const router = express.Router();

router.post('/api/products', (req, res) => {
    const {name,description} = req.body;

    if(!name){
        return res.status(400).json({msg: 'Please include a name'});  
    }

    const newProduct ={
        id: products.length + 1,
        name,
        description: description || '',
        revisions: []
    }

    products.push(newProduct);
    res.status(201).json(newProduct);
});

module.exports = router;