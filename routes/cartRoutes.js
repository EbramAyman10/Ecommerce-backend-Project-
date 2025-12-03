const express = require("express");
const { Cart } = require("../models/CartModel");
const { authMiddleware } = require("../middleware/authMidlware");
const Router = express.Router();

// Get User Cart
Router.get("", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ userId }).populate("products.productId");

    if (!cart) {
      return res
        .status(200)
        .json({ message: "Cart is empty", data: { products: [] } });
    }
    res.status(200).json({ message: "User Cart", data: cart });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Add to Cart
Router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({ userId, products: [{ productId, quantity }] });
    } else {
      const productIndex = cart.products.findIndex(
        (p) => p.productId == productId
      );
      if (productIndex > -1) {
        cart.products[productIndex].quantity = quantity;
      } else {
        cart.products.push({ productId, quantity });
      }
      await cart.save();
    }
    res.status(200).json({ message: "Item added to cart", data: cart });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Remove Item from Cart
Router.delete("/remove/:itemId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.params.itemId;

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.products = cart.products.filter((p) => p.productId != itemId);
    await cart.save();

    res.status(200).json({ message: "Item removed from cart", data: cart });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = Router;
