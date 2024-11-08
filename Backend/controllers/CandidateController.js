const Candidate = require("../models/Candidate");
// Create a new candidate profile
const createCandidate = async (req, res) => {
  try {
    const candidate = new Candidate(req.body);
    await candidate.save();
    res.status(201).json(candidate);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get a candidate profile by ID
const getCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id).populate(
      "documents jobsApplied"
    );
    if (!candidate)
      return res.status(404).json({ message: "Candidate not found" });
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a candidate’s details
const updateCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!candidate)
      return res.status(404).json({ message: "Candidate not found" });
    res.json(candidate);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Archive a candidate profile
const archiveCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      { archived: true },
      { new: true }
    );
    if (!candidate)
      return res.status(404).json({ message: "Candidate not found" });
    res.json({ message: "Candidate archived", candidate });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Export all the functions
module.exports = {
  createCandidate,
  getCandidate,
  updateCandidate,
  archiveCandidate,
};
