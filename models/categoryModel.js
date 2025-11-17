import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "category title is required"],
    },
    imageUrl: {
      type: String,
      required: [true, "category image is required"],
      default:
        "https://imgs.search.brave.com/SlGj8nF4O6jInXfGZFt-Jeti3zms8KFfn7wUlmE1t5M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ2/ODIxMDMxL3Bob3Rv/L2JhbGFuY2UtZGll/dC5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9SDV3RXBSeExK/QndsdFZtY2xPWjg5/d1VBLUhzZ0xkb05F/Q0JmSFZtRUhoZz0",
    },
  },
  { timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
