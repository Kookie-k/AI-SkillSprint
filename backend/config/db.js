const mongoose = require("mongoose");

let isConnected = false;

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log("MongoDB URI not found. Using demo memory storage.");
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });

    isConnected = true;
    console.log("MongoDB connected successfully.");
    return true;
  } catch (error) {
    isConnected = false;
    console.log("MongoDB connection failed. Using demo memory storage.");
    console.log(error.message);
    return false;
  }
}

function dbConnected() {
  return isConnected;
}

module.exports = { connectDB, dbConnected };
