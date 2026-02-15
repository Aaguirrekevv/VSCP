const express = require('express');
const app = express();
const rutasCatalogo = require('./routes/catalogo');
require('dotenv').config();

const port = process.env.PORT || 3000;

// Middleware para traducir JSON
app.use(express.json());

// Registro de rutas
app.use('/api/catalogo', rutasCatalogo);

// Encendido del servidor y mensaje de prueba
app.listen(port, () => {
    console.log(` Servidor backend listo en http://localhost:${port}`);
    console.log(`Prueba el catálogo en: http://localhost:${port}/api/catalogo`);
});
