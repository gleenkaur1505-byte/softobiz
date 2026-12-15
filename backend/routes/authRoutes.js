const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

// Admin registration (first admin only)
router.post("/register", register);

// Admin login
router.post("/login", login);

// Current logged-in admin profile
router.get("/me", authMiddleware, getMe);

module.exports = router;
