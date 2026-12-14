
const express = require('express');

const router = express.Router();

const adminData = require('./admin');

// Mostrar catálogo
router.get('/', (req, res) => {
  res.render('shop', {
    prods: adminData.products,
    pageTitle: 'Catálogo de Productos',
    path: '/'
  });
});

module.exports = router;
