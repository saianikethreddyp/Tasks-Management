const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
  process.env.mongo_url
);

    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    
  }
};

module.exports = connectDB;
//TjUwqiVRsYxIyi2Q//