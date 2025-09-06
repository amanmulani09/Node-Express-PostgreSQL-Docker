import pool from "../config/db.js";

const createUser = async (email, name) => {
  const result = await pool.query(
    "INSERT INTO users (email, name) VALUES ($1, $2) RETURNING *",
    [email, name]
  );
  return result.rows[0];
};

const getAllUser = async () => {
  console.log("Fetching all users from the database");
  const result = await pool.query("SELECT * FROM users");
  return result.rows;
};

const getUserById = async (id) => {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0];
};

const updateUser = async (id, email, name) => {
  const result = await pool.query(
    "UPDATE users SET email = $1, name = $2 WHERE id = $3 RETURNING *",
    [email, name, id]
  );
  return result.rows[0];
};

const deleteUser = async (id) => {
  const user = await getUserById(id);
  if (!user) {
    throw new Error("User not found");
  }
  const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);
  return result.rowCount > 0;
};

export default { createUser, getUserById, getAllUser, updateUser, deleteUser };
