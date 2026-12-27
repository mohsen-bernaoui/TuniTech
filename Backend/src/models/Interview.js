const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate", required: true },
    at: { type: Date, required: true },
    mode: { type: String, enum: ["video", "on-site", "phone"], default: "video" },
    notes: { type: String, trim: true, maxlength: 500 },
    status: { type: String, enum: ["scheduled", "cancelled"], default: "scheduled" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interview", interviewSchema);
