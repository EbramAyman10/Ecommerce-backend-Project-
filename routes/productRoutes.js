const express = require("express");
const { Product } = require("../models/ProductModel");
const { authMiddleware } = require("../middleware/authMidlware"); 
const { roleMiddleware } = require("../middleware/roleMiddleware");
const Router = express.Router();

// Read All Products
Router.get("", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ message: "Products List", data: products });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

// Read Single Product
Router.get("/:id", async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product found", data: product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

// Create Product (Admin Only)
Router.post("", authMiddleware, roleMiddleware("admin", "super_admin"), async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json({ message: "Product Created Successfully", data: newProduct });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

// Delete Product (Admin Only)
Router.delete("/:id", authMiddleware, roleMiddleware("admin", "super_admin"), async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await Product.findByIdAndDelete(productId);
        if (!product) {
            return res.status(404).json({ message: "Product Not Found" });
        }
        res.status(200).json({ message: "Product Deleted Successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

module.exports = Router;