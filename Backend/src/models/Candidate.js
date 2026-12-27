const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["new", "in review", "interview", "hired", "rejected"],
      default: "new",
    },
    documents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Document" }],
    jobsApplied: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
    // New education field with more details
    education: [
      {
        institution: { type: String },
        degree: { type: String },
        fieldOfStudy: { type: String },
        startDate: { type: Date },
        endDate: { type: Date },
        graduated: { type: Boolean }, // Whether the candidate graduated
      },
    ],

    // Work experience with job details
    workExperience: [
      {
        company: { type: String },
        position: { type: String },
        startDate: { type: Date },
        endDate: { type: Date },
        responsibilities: { type: String },
      },
    ],

    skills: [{ type: String, trim: true, maxlength: 40 }],

    // Social links and portfolio
    socialLinks: {
      linkedIn: { type: String },
      github: { type: String },
      personalWebsite: { type: String },
    },

    history: [
      {
        status: String,
        date: { type: Date, default: Date.now },
      },
    ],
    archived: {
      type: Boolean,
      default: false,
      date: { type: Date, default: Date.now },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Candidate", candidateSchema);
