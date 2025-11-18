import Order from "../models/orderModel.js";

export const placeOrderController = async (req, res) => {
  try {
    const { cart } = req.body;
    if (!cart) {
      return res
        .status(400)
        .json({ success: false, message: "Please add food into cart" });
    }
    let total = 0;
    cart.map((food) => (total += food.price));
    const newOrder = new Order({
      food: cart,
      payment: total,
      buyer: req.body.id,
    });
    await newOrder.save();
    res
      .status(201)
      .json({ success: true, message: "Order Placed successfully", newOrder });
  } catch (error) {
    console.log("Server Error in place Order Controller : ", error.message);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};
