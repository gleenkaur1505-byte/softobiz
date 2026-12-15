const express = require("express");
const router = express.Router();

const { getDashboardStats } = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Only logged-in admins can access dashboard statistics
router.get(
  "/stats",
  authMiddleware,
  roleMiddleware("admin"),
  getDashboardStats
);

module.exports = router;