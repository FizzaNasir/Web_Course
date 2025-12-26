const jwt = require('jsonwebtoken');
const {createHash} = require('crypto')
const pool = require('../db');
const JWT_SECRET = process.env.JWT_SECRET;

function md5(str){
    return createHash('md5')
               .update(JSON.stringify(str))
               .digest('hex');
}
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
        // console.log("all cookies", req.cookies)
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

  console.log("Inside Api")
  try {
    if (!token) return res.status(401).send("Unauthorized User");
    const userinfo = jwt.verify(token, JWT_SECRET);
    const result = await pool.query(
      'SELECT * FROM "Notes" WHERE "userId" = $1',
      [userinfo.id]
    );

    const etag = md5(result.rows)
    if(etag === req.headers['if-none-match']) {
         return res.status(304).end();
    }
    if (result.rows.length === 0) 
       return res.status(404).json({ error: "Note not found" });

    return res.status(200).set({
        "Cache-Control": "max-age=60, must-revalidate",
        'etag': etag
      })
      .json({ data: result.rows, message: "Data modified" });

  } catch (err) {
    console.log("err", err);
    res.status(500).json({ message: "Error fetching note", error: err });
  }
};

const addNote = async (req, res) => {
    const CURRENT_TIME =new Date().toISOString();
    const token = req.cookies.authToken;

    const { title, content } = req.body;
    console.log(req.body)
    try {
          if (token==undefined || token==null || token=="") return res.status(401).send("Unauthorized User");
            const userinfo = jwt.verify(token, JWT_SECRET);
            
        const result = await pool.query(
            'INSERT INTO "Notes" (title, content, "userId", "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, content, userinfo.id, CURRENT_TIME, CURRENT_TIME]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: `Error creating note ${err}`});
    }
}


const editNote = async (req, res) => {
    const CURRENT_TIME =new Date().toISOString();
     const token = req.cookies.authToken;

     if (token==undefined || token==null || token=="") 
            return res.status(401).send("Unauthorized User");

    const { title, content } = req.body;
    try {
        const result = await pool.query(
            'UPDATE "Notes" SET title = $1, "updatedAt"= $4, content = $2 WHERE id = $3 RETURNING *',
            [title, content, req.params.id, CURRENT_TIME]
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

const userNotes = async(req, res)=> {
//     // const CURRENT_TIME =new Date().toISOString();
//     // const token = req.cookies.authToken;

//     //  if (token==undefined || token==null || token=="") return res.status(401).send("Unauthorized User");
//     //         const userinfo = jwt.verify(token, JWT_SECRET);
            
//   try {
//     const result = await pool.query( 'SELECT "u.Email", c.title, c.content FROM "User" u INNER JOIN "Notes" c ON u.id = c.id WHERE u.id = $1', 
//         [1]);

//     return res.status(200).json({
//       data: result.rows,
//       message: "Joined data fetched successfully",
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ error: "Server error" });
//   }

 try {
    const result = await pool.query( 'SELECT * from pg_roles');

    return res.status(200).json({
      data: result.rows,
      message: "Joined data fetched successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

module.exports = {allNotes, addNote, editNote, deleteNote, notesById, notesByUserId, userNotes}
