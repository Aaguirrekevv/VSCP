const express = require('express');
const router = express.Router();
const pool = require('../config/db'); // Importamos la conexión

// GET: Leer todos los productos
router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM catalogo ORDER BY id ASC');
        res.json(resultado.rows);
    } catch (err) {
        console.error("Error en GET /catalogo:", err);
        res.status(500).json({ error: "No se pudo obtener el catálogo" });
    }
});

// POST: Agregar un nuevo producto 
router.post('/', async (req, res) => {
    const { nombre, descripcion, precio, stock, categoria, imagen_url } = req.body;

    // Validación humana
    if (!nombre || precio === undefined || !imagen_url) {
        return res.status(400).json({ error: "Faltan datos obligatorios (nombre, precio o imagen)" });
    }

    try {
        const query = 'INSERT INTO catalogo (nombre, descripcion, precio, stock, categoria, imagen_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
        const valores = [nombre, descripcion, precio, stock, categoria, imagen_url];
        
        const nuevoProducto = await pool.query(query, valores);
        res.status(201).json(nuevoProducto.rows[0]);
    } catch (err) {
        console.error("Error en POST /catalogo:", err);
        res.status(500).json({ error: "Error al guardar el producto" });
    }
});

// PUT: Actualizar precio y stock de un producto
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { precio, stock } = req.body;

    // Validación defensiva: Evitamos valores negativos
    if (precio < 0 || stock < 0) {
        return res.status(400).json({ error: "El precio y el stock deben ser positivos" });
    }

    try {
        const query = 'UPDATE catalogo SET precio = $1, stock = $2 WHERE id = $3 RETURNING *';
        const resultado = await pool.query(query, [precio, stock, id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.json({ mensaje: "Producto actualizado", producto: resultado.rows[0] });
    } catch (err) {
        console.error("Error en PUT /catalogo:", err);
        res.status(500).json({ error: "Error al actualizar" });
    }
});

// DELETE: Eliminar un producto por ID
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const resultado = await pool.query('DELETE FROM catalogo WHERE id = $1 RETURNING *', [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({ error: "El producto no existe" });
        }

        res.json({ mensaje: `Producto con ID ${id} eliminado correctamente` });
    } catch (err) {
        console.error("Error en DELETE /catalogo:", err);
        res.status(500).json({ error: "Error al eliminar" });
    }
});
module.exports = router;