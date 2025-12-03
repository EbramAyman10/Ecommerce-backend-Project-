const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, enum: ["kids", "men", "women"], required: true }, //Men,Women,Kid
  image: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 }, // count
  createdAt: { type: Date, default: Date.now },
  rating: {
    rate: { type: Number, default: 0 }, // متوسط التقييم
    count: { type: Number, default: 0 }, // عدد المراجعات
  },
});

const Product = mongoose.model("Product", ProductSchema);
module.exports = { Product };
