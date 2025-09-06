import express from "express";
import validateUser from "../middleware/inputValidator.js";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// define routes
router.get("/users", getAllUsers);
router.post("/user", validateUser, createUser);
router.get("/user/:id", getUserById);
router.put("/user/:id", validateUser, updateUser);
router.delete("/user/:id", deleteUser);

export default router;
