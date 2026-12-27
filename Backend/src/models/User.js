const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female"], required: true },
    role: {
      type: String,
      enum: ["Admin", "Candidate","User"],
      default: "User",
    },
    phone: { type: String },
    address: { type: String },
    savedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
    archived: { type: Boolean, default: false }, // Archive flag
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
); // Automatically adds createdAt and updatedAt

module.exports = mongoose.model("User", userSchema);
