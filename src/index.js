const express = require('express');
const cors = require('cors');
const app = express();
const rutasCatalogo = require('./routes/catalogo');
require('dotenv').config();

// Middleware para traducir JSON
app.use(cors());
app.use(express.json());

// Registro de rutas
app.use('/api/catalogo', rutasCatalogo);

// Encendido del servidor y mensaje de prueba
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(` Servidor backend listo en http://localhost:${port}`);
    console.log(`Prueba el catálogo en: http://localhost:${port}/api/catalogo`);
});
