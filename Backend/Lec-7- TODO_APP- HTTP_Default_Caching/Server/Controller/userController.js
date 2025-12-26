const jwt = require('jsonwebtoken');

const pool = require('../db');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

const authenticateUser = async(req, res) => {
    const {email, password} = req.body
     try {
            const result = await pool.query('SELECT * FROM "User" WHERE "Email" = $1 AND "Password" = $2',
                 [email, password]);
            if (result.rows.length == 0) 
                return res.status(401).json({ error: "Invalid credentials" });

            const authToken = jwt.sign(result.rows[0], JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
            res.setHeader("Set-Cookie", `authToken=${authToken}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`);

        res.status(200).json({message: "User verified"});
    } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Failed to login' });
     }
}
module.exports = {authenticateUser}