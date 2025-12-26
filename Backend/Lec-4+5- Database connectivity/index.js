require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());
const port = 3000;

const pool = new Pool();


pool.connect((err, client, release) => {
    if (err) {
        return console.error('Error acquiring client', err.stack);
    }
    client.query('SELECT NOW()', (err, result) => {
        release();
        if (err) {
            return console.error('Error executing query', err.stack);
        }
        console.log('PostgreSQL connected:', result.rows[0].now);
    });
});

app.get("/students-all", async(req, res)=> {

    try {
        const result = await pool.query('SELECT * from "Student"');
        res.json(result.rows);
    } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong", error);
  }
})

app.get("/students{/:id}", async(req, res)=> {
    console.log(req.params);
    const id = req.params.id;
    if(id == null) {
         const result = await pool.query('SELECT * from "Student"');
         res.json(result.rows);
    }
    try {
        const result = await pool.query('SELECT * from "Student" WHERE id = $1', [id] );
        res.json(result.rows);
    } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong", error);
  }
})


app.get("/students-query", async(req, res)=> {
    console.log(req.query);
    const id = req.query.id;

    if(id == null) {
         const result = await pool.query('SELECT * from "Student"');
         res.json(result.rows);
    }
    try {
        const result = await pool.query('SELECT * from "Student" WHERE id = $1', [id] );
        res.json(result.rows);
    } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong", error);
  }
})


app.post("/add-student", async(req, res)=> {
    console.log(req.body);
    const {Name, Age, Grade} = req.body;
    try {
        const result = await pool.query('INSERT INTO "Student" ("Name", "Age", "Grade") values ($1, $2, $3) RETURNING *', 
            [Name, Age, Grade] );

            // console.log(result);
        res.json(result.rows[0]);
    } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong", error);
  }
})

app.put('/update-student/:id', async (req, res) => { 
    const { id } = req.params;
    const { Name, Age, Grade } = req.body;

    try {
        const result = await pool.query(
            'UPDATE "Student" SET "Name" = $1, "Age" = $2, "Grade" = $3 WHERE id = $4 RETURNING *',
            [Name, Age, Grade, id] 
        );

        console.log("result", result)

        if (result.rows.length === 0) return res.status(404).send('Student not found');
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

app.listen(3000, ()=>{
    console.log("server running.....")
})