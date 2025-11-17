import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { createRestaurantController } from "../controllers/restaurantControllers.js";
import { getAllRestaurantController } from "../controllers/restaurantControllers.js";
import { getRestaurantById } from "../controllers/restaurantControllers.js";
import { deleteRestaurantController } from "../controllers/restaurantControllers.js";

const router = express.Router();

// Create Restaurant API Router
router.post("/create", authMiddleware, createRestaurantController);

// get All Restaurant API Router
router.get("/getAll", getAllRestaurantController);

//get Restaurant By Id API Router
router.get("/get/:id", getRestaurantById);

// delete Restaurant API Router
router.delete("/delete/:id", authMiddleware, deleteRestaurantController);

export { router };
