import express from "express";
import {
  createCategoryController,
  deleteCategoryController,
  getAllCategoryController,
  updateCategoryController,
} from "../controllers/categoryControllers.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

export const router = express.Router();

// Create category of Food
router.post("/create", authMiddleware, createCategoryController);

// get all category of Food
router.get("/getAll", getAllCategoryController);

// update category by ID
router.put("/update/:id", authMiddleware, updateCategoryController);

// delete category of Food
router.delete("/delete/:id", authMiddleware, deleteCategoryController);
