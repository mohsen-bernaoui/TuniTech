const Candidate = require("../models/Candidate");
const jwt = require("jsonwebtoken");

// Create a new candidate profile
const createCandidate = async (req, res) => {
  try {
    let candidate = new Candidate(req.body);
    const token = req.headers.authorization;

    if (!token) {
      throw new Error("Authorization token missing");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    candidate.userId = decoded.id;

    await candidate.save();
    res.status(201).json(candidate);
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

// Get a candidate profile by ID
const getCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.find({
      _id: req.params.id,
      archived: false,
    }).populate("userId", "email firstName lastName phone address");
    if (!candidate)
      return res.status(404).json({ message: "Candidate not found" });
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all candidate profiles
const getCandidates = async (req, res) => {
  try {
    // Fetch candidates, only non-archived, and populate the userId field with specific fields
    const candidates = await Candidate.find({ archived: false }).populate(
      "userId",
      "email firstName lastName phone address"
    ); // Populates userId field, only including name and email

    res.status(200).json(candidates);
  } catch (error) {
    console.error("Error fetching candidates:", error);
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
    res.status(500).json({ message: error.message });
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
// Archive a candidate profile
const unarchiveCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      { archived: false },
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
  getCandidates,
  updateCandidate,
  archiveCandidate,
  unarchiveCandidate,
};
