// jobRoutes.js
const express = require("express");
const router = express.Router();
const jobController = require("../controllers/JobsController");
const  authenticate = require("../Middleware/authMiddleware");
const isAdmin = require("../Middleware/isAdmin");
// Route to get all non-archived jobs (open to all users)
router.get("/", jobController.getAllJobs);

// Route to get a specific job by ID (open to all users)
router.get("/:id", jobController.getJobById);

// Route to create a new job (admin only)
router.post("/", authenticate, isAdmin, jobController.createJob);

// Route to update a job by ID (admin only)
router.put("/:id", authenticate, isAdmin, jobController.updateJob);

// Route to archive a job by ID instead of deleting it (admin only)
router.patch("/:id/archive", authenticate, isAdmin, jobController.archiveJob);

//Route to unarchive a job by ID (admin only)
router.patch("/:id/unarchive", authenticate, isAdmin, jobController.unarchiveJob);

//Route to get archived jobs (admin only)
router.get("/archived", authenticate, isAdmin, jobController.getArchivedJobs);

//Route apply for a job
router.post("/:id/apply", authenticate, jobController.applyForJob);

//Route to Check candidate has applied for a job
router.get("/:id/applied", authenticate, jobController.checkIfApplied);
module.exports = router;
