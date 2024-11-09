// UserContrller.js
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Get all users
const getLogedInUser = async (req, res) => {
  try {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    //only return user firstName
    res.status(200).json({ firstName: user.firstName });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
module.exports = { getLogedInUser };