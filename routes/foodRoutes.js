import express from "express";
import {
  createFoodController,
  deleteFoodByIdController,
  getAllFoodController,
  getFoodByIdController,
  getFoodByRestaurantIdController,
  updateFoodByIdController,
} from "../controllers/foodControllers.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

export const router = express.Router();

// create food
router.post("/create", authMiddleware, createFoodController);

// get all food
router.get("/getAll", getAllFoodController);

// get food by id
router.get("/get/:id", getFoodByIdController);

// getting food by restaurant Id
router.get("/getRes/:id", getFoodByRestaurantIdController);

// update food by foodId
router.put("/update/:id", authMiddleware, updateFoodByIdController);

// delete food By Id
router.delete("/delete/:id", authMiddleware, deleteFoodByIdController);
