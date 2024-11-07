const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connectionString = process.env.MONGO_URI;

    // Log the connection string to ensure it is loaded correctly
    if (!connectionString) {
      console.error("MONGO_URI is undefined or not set in the .env file.");
      process.exit(1);
    }

    await mongoose.connect(connectionString, {});

    console.log("Connected to the database");
  } catch (error) {
    console.error("Error connecting to the database:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
