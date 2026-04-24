const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Get all users
router.get('/', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [users] = await connection.query('SELECT id, username, email, role FROM users');
        connection.release();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get user by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const connection = await pool.getConnection();
        const [users] = await connection.query('SELECT id, username, email, phone, address, role FROM users WHERE id = ?', [id]);
        connection.release();
        if (users.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json(users[0]);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update user
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { username, phone, address } = req.body;
    try {
        const connection = await pool.getConnection();
        await connection.query('UPDATE users SET username = ?, phone = ?, address = ? WHERE id = ?', [username, phone, address, id]);
        connection.release();
        res.json({ message: 'User updated' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
