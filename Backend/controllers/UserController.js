// UserContrller.js
const User = require("../models/User");
const jwt = require("jsonwebtoken");


const getLogedInUser = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    //only return user firstName
    res.status(200).json({ firstName: user.firstName });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const user = await User.find({ role: { $ne: "Admin" } });
    //only return user firstName
    res.status(200).json({ user: user });
 
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({user : user});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user
const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Archive user
const archiveUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { archived: true },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User archived successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const unarchiveUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { archived: false },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User unarchived successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { 
  getLogedInUser,
  getUsers,
  getUser,
  updateUser,
  archiveUser,
  unarchiveUser,
};