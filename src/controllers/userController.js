import userService from "../services/index.js";
import { handleResponse } from "../utils/index.js";

const createUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    const user = await userService.createUser(email, name);
    handleResponse(res, 201, "User created successfully", user);
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req, res, next) => {
  console.log("Fetching all users");
  try {
    const users = await userService.getAllUser();
    handleResponse(res, 200, "Users retrieved successfully", users);
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const user = await userService.getUserById(id);
    if (!user) {
      return handleResponse(res, 404, "User not found");
    }
    handleResponse(res, 200, "User retrieved successfully", user);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  const { id } = req.params;
  const { name, email } = req.body;
  try {
    const user = await userService.updateUser(id, email, name);
    if (!user) {
      return handleResponse(res, 404, "User not found");
    }
    handleResponse(res, 200, "User updated successfully", user);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  const { id } = req.params;
  try {
    const success = await userService.deleteUser(id);
    if (!success) {
      return handleResponse(res, 404, "User not found");
    }
    handleResponse(res, 200, "User deleted successfully");
  } catch (error) {
    next(error);
  }
};

export { createUser, getAllUsers, getUserById, updateUser, deleteUser };
