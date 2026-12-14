
const express = require('express');

const router = express.Router();

// Productos almacenados en memoria
const products = [
  {
    id: '1',
    title: 'Teclado Mecánico RGB',
    price: 79.99,
    category: 'Periféricos',
    description: 'Teclado mecánico con iluminación RGB.'
  },
  {
    id: '2',
    title: 'Monitor Gaming 27"',
    price: 229.99,
    category: 'Monitores',
    description: 'Monitor Full HD de 27 pulgadas y 144 Hz.'
  }
];

// GET: Mostrar formulario
router.get('/add-product', (req, res) => {
  res.render('add-product', {
    pageTitle: 'Añadir Producto',
    path: '/admin/add-product'
  });
});

// POST: Guardar un nuevo producto
router.post('/add-product', (req, res) => {
  const { title, price, category, description } = req.body;

  const newProduct = {
    id: String(Date.now()),
    title: title.trim(),
    price: Number(price),
    category: category.trim(),
    description: description.trim()
  };

  products.push(newProduct);

  res.redirect('/');
});

exports.routes = router;
exports.products = products;
