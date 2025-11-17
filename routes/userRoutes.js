import express from "express";
import {
  deleteUserController,
  getUserController,
  resetPasswordController,
  updatePasswordController,
  updateUserController,
} from "../controllers/userControllers.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// get user API
router.get("/getUser", authMiddleware, getUserController);

// update user API
router.put("/updateUser", authMiddleware, updateUserController);

// Update password API
router.post("/updatePassword", authMiddleware, updatePasswordController);

// Reset Password API
router.post("/resetPassword", authMiddleware, resetPasswordController);

// Delete User
router.delete("/deleteUser", authMiddleware, deleteUserController);

export { router };
