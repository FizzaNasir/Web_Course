require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const notesRoutes = require("./Routes/notesRoutes.js")
const userRoutes = require("./Routes/userRoutes.js")
const jwt = require('jsonwebtoken');

const pool = require('./db');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../Client')));
app.use(express.static(path.join(__dirname, '../Client/Pages')));
app.use(cookieParser());

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

app.use("/api/notes", notesRoutes)
app.use("/api/users", userRoutes)

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
