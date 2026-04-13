const express = require('express');
const db = require('../db');
const router = express.Router();

// Get all payments
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.PaymentNumber, p.AmountPaid, p.PaymentDate, p.RecordNumber,
                   sp.ServiceDate, c.PlateNumber, c.DriverName
            FROM Payment p
            JOIN ServicePackage sp ON p.RecordNumber = sp.RecordNumber
            JOIN Car c ON sp.PlateNumber = c.PlateNumber
            ORDER BY p.PaymentDate DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create payment
router.post('/', async (req, res) => {
    const { AmountPaid, PaymentDate, RecordNumber } = req.body;
    try {
        await db.query(
            'INSERT INTO Payment (AmountPaid, PaymentDate, RecordNumber) VALUES (?, ?, ?)',
            [AmountPaid, PaymentDate, RecordNumber]
        );
        res.status(201).json({ message: 'Payment recorded successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete payment
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM Payment WHERE PaymentNumber = ?', [req.params.id]);
        res.json({ message: 'Payment deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;