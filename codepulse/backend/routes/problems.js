const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, isAdmin } = require('../middleware/auth');

// Get all problems
router.get('/', async (req, res) => {
    try {
        const [problems] = await db.query('SELECT id, title, difficulty FROM problems');
        res.json(problems);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get problem by ID
router.get('/:id', async (req, res) => {
    try {
        const [problems] = await db.query('SELECT * FROM problems WHERE id = ?', [req.params.id]);
        if (problems.length === 0) return res.status(404).json({ message: "Problem not found" });
        res.json(problems[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create problem (Admin only)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { title, description, input_format, output_format, sample_input, sample_output, difficulty } = req.body;
        const [result] = await db.query(
            'INSERT INTO problems (title, description, input_format, output_format, sample_input, sample_output, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [title, description, input_format, output_format, sample_input, sample_output, difficulty]
        );
        res.status(201).json({ message: "Problem created successfully", id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
