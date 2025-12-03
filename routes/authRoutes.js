const express = require("express");
const { User } = require("../models/UserModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Router = express.Router();
//login
Router.post("/login", async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password;
    const exsistingUser = await User.findOne({ email });
    if (!exsistingUser) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }
    const isMatch = await bcrypt.compare(password, exsistingUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }
    const token = jwt.sign(
      { id: exsistingUser._id, role: exsistingUser.role },
      "secret_123",
      { expiresIn: "30d" }
    );
    res.json({
      message: "User Login Successfully",
      token,
      user: {
        firstName: exsistingUser.firstName,
        lastName: exsistingUser.lastName,
        email: exsistingUser.email,
        role: exsistingUser.role,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Interval Server Error" });
  }
});
//register
Router.post("/register", async (req, res) => {
  try {
    const data = req.body;
    const email = data.email;
    const exsistingUser = await User.findOne({ email });
    if (exsistingUser) {
      return res.status(409).json({ message: "Email Already Exist" });
    }
    data.password = await bcrypt.hash(data.password, 12);
    const newUser = await User.create(data);
    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      "secret_123",
      { expiresIn: "30d" }
    );
    res.status(201).json({
      message: "User Created Successfully",
      token,
      user: {
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Interval Server Error" });
  }
});
module.exports = Router;
