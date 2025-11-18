import Food from "../models/foodModel.js";

export const createFoodController = async (req, res) => {
  try {
    const food = req.body;
    if (!food.title || !food.description || !food.price || !food.isAvailable) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all required fields" });
    }
    const newFood = new Food(food);
    await newFood.save();
    res
      .status(201)
      .json({ success: true, message: "Food created successfully" });
  } catch (error) {
    console.log("Server Error in Food API : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Server Error in Food API", error });
  }
};

export const getAllFoodController = async (req, res) => {
  try {
    const foods = await Food.find({});
    res.status(200).json({ success: true, totalFood: foods.length, foods });
  } catch (error) {
    console.log("Server Error in get All food API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error in Get All food API",
      error,
    });
  }
};

export const getFoodByIdController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a valid foodId" });
    }
    const food = await Food.findById(foodId);
    if (!food) {
      return res
        .status(404)
        .json({ success: false, message: "Food Id not found" });
    }
    res.status(200).json({ success: true, message: "Food found", food });
  } catch (error) {
    console.log("Server Error in Get Food By Id API : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Server Error in Get Food Api", error });
  }
};

export const getFoodByRestaurantIdController = async (req, res) => {
  try {
    const restaurantId = req.params.id;
    if (!restaurantId) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid restaurant Id",
      });
    }
    const foods = await Food.find({ restaurant: restaurantId });
    if (!foods) {
      return res
        .status(404)
        .json({ success: false, message: "No restaraunt or food found" });
    }
    res.status(200).json({ success: true, totalFood: foods.length, foods });
  } catch (error) {
    console.log(
      "Server Error in Getting Food By Restaurant Id : ",
      error.message
    );
    res.status(500).json({
      success: false,
      message: "Server Error in Getting Food By Restaurant Id : ",
      error,
    });
  }
};

export const updateFoodByIdController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res
        .status(404)
        .json({ success: false, message: "Please provide a food Id" });
    }
    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      restaurant,
      rating,
      ratingCount,
    } = req.body;
    const updatedFood = await Food.findByIdAndUpdate(
      foodId,
      {
        title,
        description,
        price,
        imageUrl,
        foodTags,
        category,
        code,
        isAvailable,
        restaurant,
        rating,
        ratingCount,
      },
      { new: true }
    );
    res
      .status(200)
      .json({
        success: true,
        message: "Successfully Update food",
        updatedFood,
      });
  } catch (error) {
    console.log("Server error in update Food API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server error in update Food Api",
      error,
    });
  }
};

export const deleteFoodByIdController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a valid food Id" });
    }
    const isDeleted = await Food.findByIdAndDelete(foodId);
    if (!isDeleted) {
      return res
        .status(404)
        .json({ success: false, message: "Food not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Food Deleted Successfully" });
  } catch (error) {
    console.log("Server Error in delete food API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error in Delete Food API",
      error,
    });
  }
};
