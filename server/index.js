const express = require('express');
const cors = require('cors');


const productsRoute = require('./routes/products');
const productIdRoute = require('./routes/productId');
const productRevisionsRoute = require('./routes/productRevisions'); 
const prodList = require('./routes/productList');
const markRevision = require('./routes/markrevision');

const app = express();
app.use(cors());
app.use(productsRoute);
app.use(productIdRoute);
app.use(productRevisionsRoute);
app.use(markRevision);
app.use(prodList);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});