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
    Job_Domains :[{ type: String , enum: ["Frontend", "Backend", "Fullstack", "DevOps", "Data Science", "Mobile", "UI/UX", "QA", "Other"]}], 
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
    archived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Candidate", candidateSchema);
