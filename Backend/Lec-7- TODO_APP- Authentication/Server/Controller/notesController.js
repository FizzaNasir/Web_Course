const jwt = require('jsonwebtoken');

const pool = require('../db');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

const allNotes = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM "Notes" ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch notes' });
    }
};

const notesById = async (req, res) => {
    try {
        const token = req.cookies.authToken;
        console.log("all cookies", req.cookies)
        if (token==undefined || token==null || token=="") 
            return res.status(401).send("Unauthorized User");

        const result = await pool.query('SELECT * FROM "Notes" WHERE id = $1', [
            req.params.id,
        ]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: 'Note not found' });

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching note' });
    }
}


const notesByUserId = async (req, res) => {
     const token = req.cookies.authToken;
    //    const token = req.cookies.authToken;
        console.log("all cookies by userId", req.cookies)
    try {
        
         if (token==undefined || token==null || token=="") return res.status(401).send("Unauthorized User");
            const userinfo = jwt.verify(token, JWT_SECRET);

            const result = await pool.query('SELECT * FROM "Notes" WHERE "userId" = $1', [
                userinfo.id,
            ]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: 'Note not found' });

        res.json(result.rows);
    } catch (err) {
        console.log("err", err)
        res.status(500).json({ message: 'Error fetching note', error: err});
    }
}

const addNote = async (req, res) => {
    const token = req.cookies.authToken;
    // const userAuth = req.headers.authorization;

   
    const { title, content } = req.body;
    console.log(req.body)
    try {
          if (token==undefined || token==null || token=="") return res.status(401).send("Unauthorized User");
            const userinfo = jwt.verify(token, JWT_SECRET);
            
        const result = await pool.query(
            'INSERT INTO "Notes" (title, content, "userId") VALUES ($1, $2, $3) RETURNING *',
            [title, content, userinfo.id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: `Error creating note ${err}`});
    }
}

const editNote = async (req, res) => {
     const token = req.cookies.authToken;
     if (token==undefined || token==null || token=="") 
            return res.status(401).send("Unauthorized User");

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
}

const deleteNote =  async (req, res) => {
    const token = req.cookies.authToken;
     if (token==undefined || token==null || token=="") 
            return res.status(401).send("Unauthorized User");
    try {
        const result = await pool.query('DELETE FROM "Notes" WHERE id = $1', [
            req.params.id,
        ]);

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error deleting note' });
    }
}

module.exports = {allNotes, addNote, editNote, deleteNote, notesById, notesByUserId}

// app.get('/api/notes', async (req, res) => {
//     try {
//         const result = await pool.query('SELECT * FROM "Notes" ORDER BY id ASC');
//         res.json(result.rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to fetch notes' });
//     }
// });


// app.get('/api/notes/:id', async (req, res) => {
//     try {
//         const result = await pool.query('SELECT * FROM "Notes" WHERE id = $1', [
//             req.params.id,
//         ]);

//         if (result.rows.length === 0)
//             return res.status(404).json({ error: 'Note not found' });

//         res.json(result.rows[0]);
//     } catch (err) {
//         res.status(500).json({ error: 'Error fetching note' });
//     }
// });

// app.post('/api/notes', async (req, res) => {
//     const { title, content } = req.body;
//     console.log(req.body)
//     try {
//         const result = await pool.query(
//             'INSERT INTO "Notes" (title, content) VALUES ($1, $2) RETURNING *',
//             [title, content]
//         );
//         res.json(result.rows[0]);
//     } catch (err) {
//         res.status(500).json({ error: `Error creating note ${err}`});
//     }
// });

// app.put('/api/notes/:id', async (req, res) => {
//     const { title, content } = req.body;

//     try {
//         const result = await pool.query(
//             'UPDATE "Notes" SET title = $1, content = $2 WHERE id = $3 RETURNING *',
//             [title, content, req.params.id]
//         );

//         if (result.rows.length === 0)
//             return res.status(404).json({ error: 'Note not found' });

//         res.json(result.rows[0]);
//     } catch (err) {
//         res.status(500).json({ error: 'Error updating note' });
//     }
// });

// app.delete('/api/notes/:id', async (req, res) => {
//     try {
//         const result = await pool.query('DELETE FROM "Notes" WHERE id = $1', [
//             req.params.id,
//         ]);

//         res.json({ success: true });
//     } catch (err) {
//         res.status(500).json({ error: 'Error deleting note' });
//     }
// });