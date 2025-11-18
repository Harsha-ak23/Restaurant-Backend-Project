import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { router as testRouter } from "./routes/testRoutes.js";
import { router as authRouter } from "./routes/authRoutes.js";
import { router as userRouter } from "./routes/userRoutes.js";
import { router as restaurantRouter } from "./routes/restaurantRoutes.js";
import { router as categoryRouter } from "./routes/categoryRoutes.js";
import { router as foodRouter } from "./routes/foodRoutes.js";
import { router as orderRouter } from "./routes/orderRoutes.js";
import { connectDB } from "./config/db.js";

// configuration of dotenv
dotenv.config();

// rest object
const app = express();

// Middleware Cors

app.use(cors());

app.use(express.json());
app.use(morgan("dev"));

// rest APIs

app.use("/api/v1/test", testRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/restaurant", restaurantRouter);
app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/food", foodRouter);
app.use("/api/v1/order", orderRouter);

app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to my Online Restaurant Application</h1>");
});

// Port Number
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running at port ${PORT}`);
});
