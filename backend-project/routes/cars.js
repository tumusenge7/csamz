const express = require('express');
const db = require('../db');
const router = express.Router();

// Get all cars
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Car ORDER BY PlateNumber');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get single car
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Car WHERE PlateNumber = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Car not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create car
router.post('/', async (req, res) => {
    const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;
    try {
        await db.query(
            'INSERT INTO Car (PlateNumber, CarType, CarSize, DriverName, PhoneNumber) VALUES (?, ?, ?, ?, ?)',
            [PlateNumber, CarType, CarSize, DriverName, PhoneNumber]
        );
        res.status(201).json({ message: 'Car created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update car
router.put('/:id', async (req, res) => {
    const { CarType, CarSize, DriverName, PhoneNumber } = req.body;
    try {
        await db.query(
            'UPDATE Car SET CarType=?, CarSize=?, DriverName=?, PhoneNumber=? WHERE PlateNumber=?',
            [CarType, CarSize, DriverName, PhoneNumber, req.params.id]
        );
        res.json({ message: 'Car updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete car
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM Car WHERE PlateNumber = ?', [req.params.id]);
        res.json({ message: 'Car deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;