const express = require('express');
const router = express.Router();
const products = require('../data/products');

router.get('/', (req, res) => {
  const featured = products.slice(0, 4);
  res.render('index', { featured });
});

module.exports = router;
