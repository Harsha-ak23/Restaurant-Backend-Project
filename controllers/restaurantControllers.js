import Restaurant from "../models/restaurantModel.js";

// Create Restaurant Controller
export const createRestaurantController = async (req, res) => {
  const restaurant = req.body;

  try {
    if (!restaurant.title || !restaurant.coords) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all required field" });
    }
    const newRestaurant = new Restaurant(restaurant);
    await newRestaurant.save();
    res.status(201).json({
      success: true,
      message: "Restaurant created successfully",
      newRestaurant,
    });
  } catch (error) {
    console.log("Error in creating new restaurant : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error in create restaurant API",
      error,
    });
  }
};

export const getAllRestaurantController = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({});
    res.status(200).json({
      success: true,
      totalCount: restaurants.length,
      restaurants,
    });
  } catch (error) {
    console.log("Error in Get All resturant API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error to Get All Restaurant List",
      error,
    });
  }
};

export const getRestaurantById = async (req, res) => {
  const restaurantId = req.params.id;
  if (!restaurantId) {
    return res
      .status(400)
      .json({ success: false, message: "Please provide a restaurant Id" });
  }
  try {
    const restaurant = await Restaurant.findById({ _id: restaurantId });
    if (!restaurant) {
      return res
        .status(404)
        .json({ success: false, message: "No restaurant found" });
    }
    res.status(200).json({ success: true, restaurant });
  } catch (error) {
    console.log("Error to Get Restaurant By Id : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error to Find Restaurant By Id",
      error,
    });
  }
};

export const deleteRestaurantController = async (req, res) => {
  const restaurantId = req.params.id;
  if (!restaurantId) {
    return res
      .status(400)
      .json({ success: false, message: "Please Provide restaurant Id" });
  }
  try {
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) {
      return res
        .status(404)
        .json({ success: false, message: "No restaurant found" });
    }
    await Restaurant.findByIdAndDelete(restaurantId);
    res
      .status(200)
      .json({
        success: true,
        message: "Restaurant Deleted Successfully",
        restaurant,
      });
  } catch (error) {
    console.log("Error in Delete Restaurant API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error in Delete Restaurant API",
      error,
    });
  }
};
