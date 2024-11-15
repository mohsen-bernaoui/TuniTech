// AuthController.js
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateTokens = require("../configs/generateToken");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const {
      password,
      email,
      firstName,
      lastName,
      dob,
      gender,
      phone,
      address,
    } = req.body;

    const user = await User.findOne({ email, archived: false });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      dob,
      gender,
      phone,
      address,
      role: "User",
    });

    await newUser.save();
    const { token, refreshToken } = generateTokens(newUser);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
    });
    console.log("User created and logged in");
    res.status(201).json({ token, message: "User created" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, archived: false });
    if (!user) {
      return res.status(400).json({ message: "Invalid email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const { token, refreshToken } = generateTokens(user);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
    });
    console.log("Logged in");
    res.status(200).json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};

const logout = async (req, res) => {
  res.cookie("refreshToken", "", { maxAge: 0 });
  console.log("Logged out");
  res.status(200).json({ message: "User logged out" });
};

const refreshToken = (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: "No refresh token provided" });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
    const newAccessToken = jwt.sign(
      { id: decoded.id },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );
    console.log("Refreshed token");
    res.json({ token: newAccessToken });
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Invalid refresh token" });
  }
};

module.exports = { register, login, logout, refreshToken };
