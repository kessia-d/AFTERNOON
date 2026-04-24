const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Get all products
router.get('/', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [products] = await connection.query('SELECT * FROM products');
        connection.release();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get product by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const connection = await pool.getConnection();
        const [products] = await connection.query('SELECT * FROM products WHERE id = ?', [id]);
        connection.release();
        if (products.length === 0) return res.status(404).json({ message: 'Product not found' });
        res.json(products[0]);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create product
router.post('/', async (req, res) => {
    const { seller_id, name, description, price, category } = req.body;
    try {
        const connection = await pool.getConnection();
        await connection.query(
            'INSERT INTO products (seller_id, name, description, price, category) VALUES (?, ?, ?, ?, ?)',
            [seller_id, name, description, price, category]
        );
        connection.release();
        res.status(201).json({ message: 'Product created' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
