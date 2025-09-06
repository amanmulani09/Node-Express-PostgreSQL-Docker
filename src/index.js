import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

//routes
import userRoutes from "./routes/userRoutes.js";

//middlewares
import errorHandler from "./middleware/errorHandler.js";

//db
import createUserTable from "./repositories/createrUserTable.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

//middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/v1/user", userRoutes);

//Error Handling middleware
app.use(errorHandler);

//create table before starting the server
createUserTable();

//server
app.listen(PORT, () => {
  console.log(`Server is running on http:localhost:${PORT}`);
});

app.get("/", async (req, res) => {
  const response = await pool.query("SELECT current_database()");
  res.send(`the database connected is ${response.rows[0].current_database}`);
});
