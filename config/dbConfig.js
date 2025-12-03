const mongoose = require("mongoose");
async function dbConnect() {
    try {
        await mongoose.connect("mongodb://localhost:27017/ecommerce_react");
        console.log("DB CONNECTED SUCCESSFULLY");
    }
    catch(error)
    {
        console.log("DB CONNECTION ERROR", error);
    }
}
module.exports={dbConnect};