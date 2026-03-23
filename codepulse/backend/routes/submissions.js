const express = require('express');
const router = express.Router();
const axios = require('axios');
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

const LANGUAGE_MAP = {
    'python': { language: 'python3', versionIndex: '3' },
    'cpp': { language: 'cpp17', versionIndex: '0' },
    'java': { language: 'java', versionIndex: '4' }
};

router.post('/submit', authenticateToken, async (req, res) => {
    try {
        const { problem_id, code, language } = req.body;
        const user_id = req.user.id;

        const [problems] = await db.query('SELECT sample_input, sample_output FROM problems WHERE id = ?', [problem_id]);
        if (problems.length === 0) return res.status(404).json({ message: 'Problem not found' });

        const problem = problems[0];
        const langConfig = LANGUAGE_MAP[language] || LANGUAGE_MAP['python'];

        const response = await axios.post('https://api.jdoodle.com/v1/execute', {
            clientId: process.env.JDOODLE_CLIENT_ID,
            clientSecret: process.env.JDOODLE_SECRET,
            script: code,
            language: langConfig.language,
            versionIndex: langConfig.versionIndex,
            stdin: problem.sample_input || ''
        });

        const resultOutput = response.data.output || 'No output';
        const resultStatus = response.data.statusCode === 200 ? 'Accepted' : 'Runtime Error';

        await db.query(
            'INSERT INTO submissions (user_id, problem_id, code, language, output, status) VALUES (?, ?, ?, ?, ?, ?)',
            [user_id, problem_id, code, language, resultOutput, resultStatus]
        );

        res.json({ output: resultOutput, status: resultStatus, stdout: resultOutput, stderr: null });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

router.get('/', authenticateToken, async (req, res) => {
    try {
        const [submissions] = await db.query(
            'SELECT s.*, p.title as problem_title FROM submissions s JOIN problems p ON s.problem_id = p.id WHERE s.user_id = ? ORDER BY s.created_at DESC',
            [req.user.id]
        );
        res.json(submissions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;