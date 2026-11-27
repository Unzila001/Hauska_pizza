import "dotenv/config";
import express from "express";
import cors from "cors";
import mariadb from "mariadb";

const app = express();

app.use(cors());
app.use(express.json());

const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body ?? {};

  if (typeof username !== "string" || !username.trim() ||
      typeof password !== "string" || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const users = await pool.query(
    "SELECT email, hash FROM `user` WHERE email = ? LIMIT 1",
    [username.trim()]
  );
  const user = users[0];

  if (!user || user.hash !== password) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  return res.json({ message: "Login successful", email: user.email });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`API running at http://localhost:${port}`);
});