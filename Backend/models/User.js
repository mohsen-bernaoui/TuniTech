const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female"], required: true },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" , required: true},
    role: {
      type: String,
      enum: ["Admin", "Candidate"],
      default: "Candidate",
    },
    phone: { type: String },
    address: { type: String },
    archived: { type: Boolean, default: false }, // Archive flag
  },
  { timestamps: true }
); // Automatically adds createdAt and updatedAt

module.exports = mongoose.model("User", userSchema);
