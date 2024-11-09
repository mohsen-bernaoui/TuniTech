// UserRoutes.js
const express = require("express");
const router = express.Router();
const authenticate = require("../Middleware/authMiddleware");
const isAdmin = require("../Middleware/isAdmin");
const userController = require("../controllers/UserController");

// Get logged in user
router.get("/LoggedIn", authenticate, userController.getLogedInUser);

module.exports = router;