import Category from "../models/categoryModel.js";

// create category controller
export const createCategoryController = async (req, res) => {
  const category = req.body;
  if (!category.title) {
    return res
      .status(400)
      .json({ success: false, message: "Please provide all required field" });
  }
  try {
    const newCategory = new Category(category);
    await newCategory.save();
    res.status(201).json({
      success: true,
      message: "Category created successfully",
      newCategory,
    });
  } catch (error) {
    console.log("Error in creating Food Category API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error to create food category API",
      error,
    });
  }
};

// get all category controller
export const getAllCategoryController = async (req, res) => {
  try {
    const category = await Category.find({});
    res.status(200).json({
      success: true,
      message: "Successfully get all category",
      count: category.length,
      category,
    });
  } catch (error) {
    console.log("Error in Get all category API : ", error.message);
    res.status({
      success: false,
      message: "Server Error in getall category API",
      error,
    });
  }
};

// update category controller
export const updateCategoryController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(404)
        .json({ success: false, message: "ID is required" });
    }
    const category = req.body;
    if (!category.title || !category.imageUrl) {
      return res
        .status(400)
        .json({ success: false, message: "Title and imageUrl required" });
    }
    const newCategory = await Category.findByIdAndUpdate(
      { _id: id },
      { title: category.title, imageUrl: category.imageUrl },
      { new: true }
    );
    if (!newCategory) {
      return res
        .status(404)
        .json({ success: false, message: "Category Not found" });
    }
    res.status(200).json({
      success: true,
      message: "Category Updated successfully",
      newCategory,
    });
  } catch (error) {
    console.log("Error in Update API : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Server Error in Update API", error });
  }
};

// delete Category controller
export const deleteCategoryController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Category Id is required" });
    }
    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: "Category Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Category Deleted Successfully" });
  } catch (error) {
    console.log("Error in delete category API", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error in Delete category API",
      error,
    });
  }
};
