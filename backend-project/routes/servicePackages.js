const express = require('express');
const db = require('../db');
const router = express.Router();

// Get all service records with joins
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT sp.RecordNumber, sp.ServiceDate, 
                   c.PlateNumber, c.DriverName, c.CarType,
                   p.PackageName, p.PackagePrice
            FROM ServicePackage sp
            JOIN Car c ON sp.PlateNumber = c.PlateNumber
            JOIN Package p ON sp.PackageNumber = p.PackageNumber
            ORDER BY sp.ServiceDate DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create service record
router.post('/', async (req, res) => {
    const { ServiceDate, PlateNumber, PackageNumber } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO ServicePackage (ServiceDate, PlateNumber, PackageNumber) VALUES (?, ?, ?)',
            [ServiceDate, PlateNumber, PackageNumber]
        );
        res.status(201).json({ RecordNumber: result.insertId, message: 'Service record created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete service record
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM ServicePackage WHERE RecordNumber = ?', [req.params.id]);
        res.json({ message: 'Service record deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;