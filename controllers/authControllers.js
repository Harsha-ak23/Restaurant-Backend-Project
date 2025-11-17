import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";

// Registration Controller
export const registerController = async (req, res) => {
  const user = req.body;
  if (
    !user.userName ||
    !user.email ||
    !user.password ||
    !user.phone ||
    !user.address ||
    !user.secret
  ) {
    return res
      .status(500)
      .json({ success: false, message: "Please enter all required field" });
  }
  const userEmail = user.email;
  try {
    const existing = await User.findOne({ userEmail });
    if (existing) {
      return res.status(500).json({
        success: false,
        message: "Email already registered please login",
      });
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(user.password, saltRounds);
    const newUser = new User({ ...user, password: hashedPassword });
    await newUser.save();
    res.status(201).json({
      success: true,
      data: newUser,
      message: "Successfully registered",
    });
  } catch (error) {
    console.error("Error to create new User : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Error in register user API" });
  }
};

// Login Controller
export const loginController = async (req, res) => {
  const loginUser = req.body;
  if (!loginUser.email || !loginUser.password) {
    return res
      .status(500)
      .json({ success: false, message: "Please fill required field" });
  }
  try {
    const user = await User.findOne({ email: loginUser.email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not Found" });
    }
    const userPassword = await bcrypt.compare(
      loginUser.password,
      user.password
    );
    if (!userPassword) {
      return res
        .status(404)
        .json({ success: false, message: "Password is Invalid" });
    }
    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });
    user.password = undefined;
    res
      .status(200)
      .json({ success: true, message: "User login Successfully", token, user });
  } catch (error) {
    console.error("Error in Login : ", error.message);
    res.status(500).json({ success: false, message: "Server Error in Login" });
  }
};
