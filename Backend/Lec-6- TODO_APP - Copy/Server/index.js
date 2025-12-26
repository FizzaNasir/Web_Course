require('dotenv').config();
const express = require('express');
const pool = require('./db');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../Client')));
app.use(express.static(path.join(__dirname, '../Client/Pages')));

app.get('/api/notes', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM "Notes" ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch notes' });
    }
});


app.get('/api/notes/:id', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM "Notes" WHERE id = $1', [
            req.params.id,
        ]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: 'Note not found' });

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching note' });
    }
});

app.post('/api/notes', async (req, res) => {
    const { title, content } = req.body;
    console.log(req.body)
    try {
        const result = await pool.query(
            'INSERT INTO "Notes" (title, content) VALUES ($1, $2) RETURNING *',
            [title, content]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: `Error creating note ${err}`});
    }
});

app.put('/api/notes/:id', async (req, res) => {
    const { title, content } = req.body;

    try {
        const result = await pool.query(
            'UPDATE "Notes" SET title = $1, content = $2 WHERE id = $3 RETURNING *',
            [title, content, req.params.id]
        );

        if (result.rows.length === 0)
            return res.status(404).json({ error: 'Note not found' });

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Error updating note' });
    }
});

app.delete('/api/notes/:id', async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM "Notes" WHERE id = $1', [
            req.params.id,
        ]);

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error deleting note' });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
