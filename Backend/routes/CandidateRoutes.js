const express = require("express");
const router = express.Router();
const candidateController = require("../controllers/CandidateController");
const authenticate = require("../Middleware/authMiddleware");
const isAdmin = require("../Middleware/isAdmin");

// POST - Create a new candidate
router.post("/", authenticate, candidateController.createCandidate);
// GET - Read all candidates
router.get("/", candidateController.getCandidates);

// GET - Read a candidate by ID
router.get("/:id", candidateController.getCandidate);

// PUT - Update a candidate by ID
router.put("/:id", authenticate, isAdmin, candidateController.updateCandidate);

// DELETE - Archive a candidate by ID
router.delete(
  "/:id",
  authenticate,
  isAdmin,
  candidateController.archiveCandidate
);

module.exports = router;
