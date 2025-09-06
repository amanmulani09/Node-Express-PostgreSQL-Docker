import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

//middlewares
app.use(express.json());
app.use(cors());

// Routes

//Error Handling middleware

app.listen(PORT, () => {
  console.log(`Server is running on http:localhost:${PORT}`);
});

app.get("/", async (req, res) => {
  const response = await pool.query("SELECT current_database()");
  res.send(`the database connected is ${response.rows[0].current_database}`);
});
