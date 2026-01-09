const express = require('express');
const router = express.Router();

const products = [
  { id: 1, title: 'Producto 1', price: 100 },
  { id: 2, title: 'Producto 2', price: 200 }
];

router.get('/', (req, res) => {
  res.json(products);
});

module.exports = router;
