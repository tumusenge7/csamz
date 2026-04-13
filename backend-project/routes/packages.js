const express = require('express');
const db = require('../db');
const router = express.Router();

// Get all packages
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Package');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create package
router.post('/', async (req, res) => {
    const { PackageName, PackageDescription, PackagePrice } = req.body;
    try {
        await db.query(
            'INSERT INTO Package (PackageName, PackageDescription, PackagePrice) VALUES (?, ?, ?)',
            [PackageName, PackageDescription, PackagePrice]
        );
        res.status(201).json({ message: 'Package created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update package
router.put('/:id', async (req, res) => {
    const { PackageName, PackageDescription, PackagePrice } = req.body;
    try {
        await db.query(
            'UPDATE Package SET PackageName=?, PackageDescription=?, PackagePrice=? WHERE PackageNumber=?',
            [PackageName, PackageDescription, PackagePrice, req.params.id]
        );
        res.json({ message: 'Package updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete package
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM Package WHERE PackageNumber = ?', [req.params.id]);
        res.json({ message: 'Package deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;