import mongoose from "mongoose";
import dotenv from "dotenv";

export const connectDB = async () => {
  try {
    const mongo = await mongoose.connect(process.env.MONGO_URL);
    console.log("Database connected successfully : ", mongo.connection.host);
  } catch (error) {
    console.error("Database connection failed : ", error.message);
    process.exit(1);
  }
};
