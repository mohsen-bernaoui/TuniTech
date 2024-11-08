const User = require("../models/User");
const bcrypt = require("bcryptjs");
const isAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (user.role !== "Admin") {
      return res.status(403).json({ message: "Unauthorized" });
    }
    next();
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
        }
    }
module.exports = isAdmin;
