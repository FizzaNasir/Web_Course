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

        return res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching note' });
    }
}


// const notesByUserId = async (req, res) => {
//      const token = req.cookies.authToken;
//      const ifModifiedSince = req.headers["if-modified-since"];
//      console.log("IfModifiedSinceheader", ifModifiedSince)
     
//      const lastModified = new Date.now //add another column of createdAt and updatedAt in notes table
//      //and write updatedAt inside this

//         // If client sent If-Modified-Since → check freshness
//         if (ifModifiedSince && new Date(ifModifiedSince) >= new Date(lastModified)) {

//             // Resource NOT changed → send 304
//             res.status(304).json({message: `No change`})

//             // res.writeHead(304, {
//             //     "Date": new Date().toUTCString()
//             // });
//             // return res.end();
//         }
        
//     try {
        
//          if (token==undefined || token==null || token=="") return res.status(401).send("Unauthorized User");
//             const userinfo = jwt.verify(token, JWT_SECRET);

//             const result = await pool.query('SELECT * FROM "Notes" WHERE "userId" = $1', [
//                 userinfo.id,
//             ]);

//         if (result.rows.length === 0)
//             return res.status(404).json({ error: 'Note not found' });

//         // res.json(result.rows);
//         return res.status(200).set({
//             "Last-Modified": lastModified,
//             "Cache-Control": "private",
//             "Expires": new Date(Date.now() + 3600000) // expires in 1 hour
//         })
//         .json({data: result.rows, message: "Data modified"});

//     } catch (err) {
//         console.log("err", err)
//         res.status(500).json({ message: 'Error fetching note', error: err});
//     }
// }

// const notesByUserId = async (req, res) => {
//   const token = req.cookies.authToken;
//   const ifModifiedSince = req.headers["if-modified-since"];
 
//   try {
//     if (!token) return res.status(401).send("Unauthorized User");
//     const userinfo = jwt.verify(token, JWT_SECRET);

//     const maxDateResult= await pool.query(
//         'SELECT MAX("updatedAt") AS lastmodified FROM "Notes" WHERE "userId" = $1',
//         [userinfo.id]
//     );

//     const lastModified = maxDateResult.rows[0].lastmodified.toString()

//       if (ifModifiedSince && new Date(ifModifiedSince) >= lastModified) {
//         return res.status(304).json({ message: "No change" });
//     }
//     console.log("last modified: ", lastModified)
//     console.log("if modified since ", ifModifiedSince)

//     const result = await pool.query(
//       'SELECT * FROM "Notes" WHERE "userId" = $1',
//       [userinfo.id]
//     );

//     if (result.rows.length === 0) 
//       return res.status(404).json({ error: "Note not found" });

//     return res
//       .status(200)
//       .set({
//         "Last-Modified": lastModified,
//         "Cache-Control": "private",
//         "Expires": new Date(Date.now() + 5000).toUTCString(), // 1 hour
//       })
//       .json({ data: result.rows, message: "Data modified" });

//   } catch (err) {
//     console.log("err", err);
//     res.status(500).json({ message: "Error fetching note", error: err });
//   }
// };

const notesByUserId = async (req, res) => {
  const token = req.cookies.authToken;
  const ifModifiedSince = req.headers["if-modified-since"];

  try {
    if (!token) return res.status(401).send("Unauthorized User");
    const userinfo = jwt.verify(token, JWT_SECRET);

    const maxDateResult = await pool.query(
        'SELECT MAX("updatedAt") AS lastmodified FROM "Notes" WHERE "userId" = $1',
        [userinfo.id]
    );

    const lastModified = new Date(maxDateResult.rows[0].lastmodified);

    if (ifModifiedSince && new Date(ifModifiedSince) >= lastModified) {
        return res.status(304).end();
    }

    console.log("last modified:", lastModified.toUTCString());
    console.log("if modified since:", ifModifiedSince);

    const result = await pool.query(
      'SELECT * FROM "Notes" WHERE "userId" = $1',
      [userinfo.id]
    );

    if (result.rows.length === 0) 
      return res.status(404).json({ error: "Note not found" });

    return res
      .status(200)
      .set({
        "Last-Modified": lastModified.toUTCString(),
        "Cache-Control": "private",
        "Expires": new Date(Date.now() + 60000).toUTCString(), // 5 seconds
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

module.exports = {allNotes, addNote, editNote, deleteNote, notesById, notesByUserId}
