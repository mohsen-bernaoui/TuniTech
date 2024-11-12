const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: String },
    salary: { type: Number },
    priority: { type: String, enum: ["low", "medium", "high"] },
    location: { type: String },
    type: { type: String, enum: ["full-time", "part-time", "contract"] },
    expirationDate: { type: Date },
    postedOn: { type: Date, default: Date.now },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    candidatesApplied: [
      {
        candidate: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Candidate",
        },
        status: {
          type: String,
          enum: ["in review", "interview", "hired", "rejected"],
          default: "in review",
        },
      },
    ],
    archived: { type: Boolean, default: false }, // Archive flag
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
