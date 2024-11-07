// AuthRoutes.js
const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/AuthController");

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.post("/refreshToken", AuthController.refreshToken);
router.get("/logout", AuthController.logout);

module.exports = router;
