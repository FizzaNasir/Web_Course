import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// ✅ Enable CORS for all routes
app.use(cors({ origin: "http://127.0.0.1:5500" }));

// ✅ Parse incoming data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// ✅ URL param route (fixed missing /)
app.get('/api/user{/:id}', (req, res) => {
  // res.send({ message: `User ID received: ${req.params.id}` });
  let id = req.params.id

  if (!id) {
    return res.status(400).json({success: false, message: "User ID is required" }); // Bad Request
  }

  res.status(200).json({ success: true, message: `User ID received: ${id}` }); // OK
});

// ✅ Query params route
app.get("/api/search", (req, res) => {
  const { term, limit } = req.query;
  res.send({ message: `Searched for ${term} with limit ${limit}` });
});

// ✅ POST body route
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "fizza" && password === "123") {
    res.send({ success: true, message: "Login successful!" });
  } else {
    res.send(400, { success: false, message: "Invalid credentials." });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
