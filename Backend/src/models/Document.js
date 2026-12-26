const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: true,
    },
    type: { type: String, required: true }, // e.g., 'resume', 'cover letter', etc.
    fileUrl: { type: String, required: true }, // URL or path to the document file
    status: {
      type: String,
      enum: ["submitted", "verified", "rejected"],
      default: "submitted",
    },
    uploadedAt: { type: Date, default: Date.now },
    archived: { type: Boolean, default: false }, // Archive flag for soft delete
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);
