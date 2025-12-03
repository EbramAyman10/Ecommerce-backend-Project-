const express = require('express');
const cors = require('cors'); 
const { dbConnect } = require('./config/dbConfig');
const UserRouter = require("./routes/userRoutes");
const authRouter = require("./routes/authRoutes");
const productRouter = require("./routes/productRoutes");
const cartRouter = require("./routes/cartRoutes");
const orderRouter = require("./routes/orderRoutes");

const app = express();

// middleware
app.use(express.json());
app.use(cors()); // activate cors for any domain for now

// Routes
app.use("/auth", authRouter);
app.use("/users", UserRouter);
app.use("/products", productRouter);
app.use("/cart", cartRouter);
app.use("/orders", orderRouter);

// First Connection
dbConnect();

app.listen(8080, () => {
    console.log('SERVER RUNNING AT 8080');
});