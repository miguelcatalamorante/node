const express = require('express');
const bodyParser = require('body-parser');

const app = express();

const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');

app.use(bodyParser.urlencoded({extended: false}));

app.use((req,res,next)=>{
    res.status(404).send('<h1>404. Page not found</h1>');
});

app.use(shopRoutes);
app.use(shopRoutes);

app.listen(3000);