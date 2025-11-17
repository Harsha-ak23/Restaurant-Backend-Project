import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const getUserController = async (req, res) => {
  try {
    const user = await User.findById({ _id: req.user.id });
    console.log(req.user);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User Not Found" });
    }
    user.password = undefined;
    res
      .status(200)
      .json({ success: true, message: "User found Successfully", user });
  } catch (error) {
    console.error("Error in get User details : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error to get User Details",
      error,
    });
  }
};

export const updateUserController = async (req, res) => {
  try {
    const user = await User.findById({ _id: req.user.id });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User Not Found" });
    }
    const { userName, phone, address, secret } = req.body;
    if (userName) user.userName = userName;
    if (phone) user.phone = phone;
    if (address) user.address = address;
    if (secret) user.secret = secret;
    await user.save();
    user.password = undefined;
    res.status(200).json({
      success: true,
      message: "Update user details successfully",
      user,
    });
  } catch (error) {
    console.error("Error in Update User API : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Error in Update User API" });
  }
};

export const updatePasswordController = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res
        .status(500)
        .json({ success: false, message: "Please fill all required Field" });
    }
    const user = await User.findById({ _id: req.user.id });
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res
        .status(404)
        .json({ success: false, message: "Wrong Password Entered" });
    }
    user.password = await bcrypt.hash(newPassword, 10);
    user.save();
    res
      .status(200)
      .json({ success: true, message: "Password successfully updated" });
  } catch (error) {
    console.error("Error in Update Password : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Error in update API", error });
  }
};

export const resetPasswordController = async (req, res) => {
  try {
    const { email, secret, newPassword } = req.body;
    if (!email || !secret || !newPassword) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all required field" });
    }
    const user = await User.findOne({ email, secret });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();
    user.password = undefined;
    res
      .status(200)
      .json({ success: true, message: "Reset Password successful", user });
  } catch (error) {
    console.log("Error in reset password API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error in Reset Password API",
      error,
    });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    await User.findByIdAndDelete({ _id: req.user.id });
    res
      .status(200)
      .json({ success: true, message: "User Deleted Successfully" });
  } catch (error) {
    console.error("Error in Deleting User : ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error in Deleting User",
      error,
    });
  }
};
