const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: String },
    salary: { type: Number },
    priority: { type: Boolean, default: false },
    expirationDate: { type: Date },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    candidatesApplied: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Candidate" },
    ],
    archived: { type: Boolean, default: false }, // Archive flag
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
