
const express = require('express');
const path = require('path');

const app = express();

// Importar las rutas
const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');

// Motor de plantillas
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Rutas principales
app.use('/admin', adminRoutes.routes);
app.use(shopRoutes);

// Middleware para errores 404
app.use((req, res) => {
  res.status(404).render('404', {
    pageTitle: 'Página no encontrada',
    path: ''
  });
});

// Iniciar servidor
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
