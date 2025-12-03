const express = require("express");
const { Order } = require("../models/OrderModel");
const { Cart } = require("../models/CartModel");
const { Product } = require("../models/ProductModel");
const { authMiddleware } = require("../middleware/authMidlware");
const { roleMiddleware } = require("../middleware/roleMiddleware");
const Router = express.Router();

// Create Order (Checkout)
Router.post("", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { address } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalAmount = 0;
    const orderProducts = [];

    //calculate the total and prepare the order details
    for (const item of cart.products) {
      const product = await Product.findById(item.productId);
      if (!product) continue;
      if (product) {
        totalAmount += product.price * item.quantity;
        orderProducts.push({
          productId: product._id,
          name: product.name || product.title || "Unknown Product",
          quantity: item.quantity,
          price: product.price,
        });
      }
    }

    const newOrder = await Order.create({
      userId,
      products: orderProducts,
      totalAmount,
      address,
    });

    //clear the cart after the order is completed
    await Cart.findOneAndUpdate({ userId }, { products: [] });

    res
      .status(201)
      .json({ message: "Order placed successfully", data: newOrder });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Update Status
Router.patch(
  "/:orderId",
  authMiddleware,
  roleMiddleware("admin", "super_admin"),
  async (req, res) => {
    try {
      const { orderId } = req.params;
      const { status } = req.body;

      const validStatuses = ["pending", "shipped", "delivered", "cancelled"];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid status value" });
      }

      const updatedOrder = await Order.findByIdAndUpdate(
        orderId,
        { status: status },
        { new: true }
      );

      if (!updatedOrder) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.status(200).json({
        message: "Order status updated successfully",
        data: updatedOrder,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
);

// Get User Orders
Router.get("", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json({ message: "User Orders", data: orders });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = Router;
