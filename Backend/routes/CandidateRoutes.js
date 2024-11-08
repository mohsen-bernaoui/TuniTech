const express = require("express");
const router = express.Router();
const candidateController = require("../controllers/CandidateController");

// POST - Create a new candidate
router.post("/candidates", candidateController.createCandidate);

// GET - Read a candidate by ID
router.get("/candidates/:id", candidateController.getCandidate);

// PUT - Update a candidate by ID
router.put("/candidates/:id", candidateController.updateCandidate);

// DELETE - Archive a candidate by ID
router.delete("/candidates/:id", candidateController.archiveCandidate);

module.exports = router;
