// jobController.js
const Job = require("../models/Job");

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
    //find job by id and populate candidatesApplied and not archived
    const job = await Job.findById(req.params.id).populate({
      path: "candidatesApplied",
      match: { archived: false },
    });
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

module.exports = {
  getAllJobs,
  createJob,
  getJobById,
  updateJob,
  archiveJob,
  getArchivedJobs,
  unarchiveJob,
};
