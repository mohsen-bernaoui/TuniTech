// jobController.js
const Job = require("../models/Job");
const Candidate = require("../models/Candidate");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
// Get all non-archived jobs
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ archived: false });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a new job
const createJob = async (req, res) => {
  try {
    const job = new Job(req.body);
    const savedJob = await job.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get a single job by ID
const getJobById = async (req, res) => {
  try {
    //find job by id and and not archived
    const job = await Job.findOne({ _id: req.params.id, archived: false });
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a job by ID
const updateJob = async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate({ match: { archived: false } });
    if (!updatedJob) return res.status(404).json({ message: "Job not found" });
    res.status(200).json(updatedJob);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Archive a job instead of deleting it
const archiveJob = async (req, res) => {
  try {
    const archivedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { archived: true },
      { new: true }
    );
    if (!archivedJob) return res.status(404).json({ message: "Job not found" });
    res.status(200).json({ message: "Job archived successfully", archivedJob });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Archive a job instead of deleting it
const unarchiveJob = async (req, res) => {
  try {
    const archivedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { archived: false },
      { new: false }
    );
    if (!archivedJob) return res.status(404).json({ message: "Job not found" });
    res.status(200).json({ message: "Job archived successfully", archivedJob });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Get Archived jobs
const getArchivedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ archived: true });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Apply for a job
const applyForJob = async (req, res) => {
  try {
    // Find the job based on the job ID passed in the request parameters
    const job = await Job.findById(req.params.id, { archived: false });
    if (!job) return res.status(404).json({ message: "Job not found" });

    // Get the token from the authorization header
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Update user role to Candidate (Marouene)
    await User.findByIdAndUpdate(decoded.id, { role: "Candidate" });

    // Find the candidate using the decoded user ID
    let candidate = await Candidate.findOne({
      userId: decoded.id,
      archived: false, // Ensure candidate is not archived
    });

    // If the candidate does not exist, create a new candidate
    if (!candidate) {
      candidate = new Candidate({
        userId: decoded.id,
        status: "new", // Set candidate status as new
        archived: false, // Ensure candidate is not archived
        // Add other necessary fields, such as name, email, etc. depending on your schema
      });
      await candidate.save(); // Save the new candidate to the database
    }

    // Check if the candidate has already applied to this job
    if (candidate.jobsApplied.includes(job._id)) {
      return res
        .status(400)
        .json({ message: "You have already applied for this job" });
    }

    // Ensure uniqueness using addToSet to avoid duplicates
    candidate.jobsApplied.push(job._id); // Add the job ID to the candidate's jobsApplied
    job.candidatesApplied.push(candidate._id); // Add the candidate ID to the job's candidatesApplied

    // Save both the candidate and the job after updating
    await candidate.save();
    await job.save();

    // Respond with a success message
    res.status(200).json({ message: "Applied for job successfully" });
  } catch (error) {
    // Catch any error and send an internal server error response
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};
// Check if Candidate has already applied for the job
const checkIfApplied = async (req, res) => {
  try {
    // Get the token from the authorization header
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the candidate using the decoded user ID
    const candidate = await Candidate.findOne({
      userId: decoded.id,
      archived: false, // Ensure candidate is not archived
    });

    // Find the job based on the job ID passed in the request parameters
    const job = await Job.findById(req.params.id, { archived: false });
    if (!job) return res.status(404).json({ message: "Job not found" });

    // Check if the candidate has already applied to this job
    if (candidate.jobsApplied.includes(job._id)) {
      return res.status(200).json({ applied: true });
    }

    // If the candidate has not applied, return false
    res.status(200).json({ applied: false });
  } catch (error) {
    // Catch any error and send an internal server error response
    res.status(500).json({ error: error.message });
  }
};
module.exports = {
  getAllJobs,
  createJob,
  getJobById,
  updateJob,
  archiveJob,
  getArchivedJobs,
  unarchiveJob,
  applyForJob,
  checkIfApplied,
};
