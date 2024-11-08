const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["weekly_summary", "document_completion", "job_placements"],
      required: true,
    },
    generatedAt: { type: Date, default: Date.now },
    data: { type: mongoose.Schema.Types.Mixed }, // Flexible data structure for different report types
    archived: { type: Boolean, default: false }, // Archive flag
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
