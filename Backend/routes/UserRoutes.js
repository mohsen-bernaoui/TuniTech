// UserRoutes.js
const express = require("express");
const router = express.Router();
const authenticate = require("../Middleware/authMiddleware");
const isAdmin = require("../Middleware/isAdmin");
const userController = require("../controllers/UserController");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Get logged in user
router.get("/LoggedIn", authenticate, userController.getLogedInUser);

router.get("/role", authenticate, async (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user: user });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
