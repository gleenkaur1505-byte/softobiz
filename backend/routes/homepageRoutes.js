const express = require("express");
const router = express.Router();

const {
  getHomepageContent,
  updateHomepageContent
} = require("../controllers/homepageController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public homepage config
router.get("/", getHomepageContent);

// Admin-only update
router.put("/", authMiddleware, roleMiddleware("admin"), updateHomepageContent);

module.exports = router;
