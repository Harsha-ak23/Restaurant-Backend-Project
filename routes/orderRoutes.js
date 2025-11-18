import express from "express";
import { placeOrderController } from "../controllers/orderControllers.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

export const router = express.Router();

// create Order
router.post("/placeOrder", authMiddleware, placeOrderController);
