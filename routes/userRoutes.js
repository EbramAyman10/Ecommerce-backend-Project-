const express = require("express");
const { User } = require("../models/UserModel");
const { authMiddleware } = require("../middleware/authMidlware");
const { roleMiddleware } = require("../middleware/roleMiddleware");
const bcrypt = require("bcrypt");
const Router = express.Router();

// Read All
Router.get("", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ message: "Users List", data: users });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Read Single
Router.get("/:id", async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User found", data: user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

//Create
Router.post("", async (req, res) => {
    try {
        const email = req.body.email;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "Email Already Exist" });
        }

        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(req.body.password, salt);

        const newUser = await User.create(req.body);
        res.status(201).json({ message: "User Created Successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

// Update
Router.patch("/:id", async (req, res) => {
    try {
        const userId = req.params.id;
        const data = req.body;
        const UpdatedUser = await User.findByIdAndUpdate(userId, data, { new: true });
        if (!UpdatedUser) {
            return res.status(404).json({ message: "User Not Found" });
        }
        res.status(200).json({ message: "User Data Updated Successfully", data: UpdatedUser });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

// Delete
Router.delete("/:id", authMiddleware, roleMiddleware("super_admin", "admin"), async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findByIdAndDelete(userId);
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }
        res.status(200).json({ message: "User Deleted Successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

module.exports = Router;