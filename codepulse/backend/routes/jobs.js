const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, isAdmin } = require('../middleware/auth');

// Get all jobs
router.get('/', async (req, res) => {
    try {
        const [jobs] = await db.query('SELECT * FROM jobs ORDER BY created_at DESC');
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get job by ID
router.get('/:id', async (req, res) => {
    try {
        const [jobs] = await db.query('SELECT * FROM jobs WHERE id = ?', [req.params.id]);
        if (jobs.length === 0) return res.status(404).json({ message: "Job not found" });
        res.json(jobs[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Post job (Admin only)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { company_name, role, package, eligibility, hiring_process, apply_link } = req.body;
        const [result] = await db.query(
            'INSERT INTO jobs (company_name, role, package, eligibility, hiring_process, apply_link) VALUES (?, ?, ?, ?, ?, ?)',
            [company_name, role, package, eligibility, hiring_process, apply_link]
        );
        res.status(201).json({ message: "Job posted successfully", id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
