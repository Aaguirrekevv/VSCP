const { Pool } = require('pg');
require('dotenv').config(); // Leemos el archivo .env

// Configuramos el pool usando variables de entorno
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Exportamos el pool para que otros módulos lo usen
module.exports = pool;