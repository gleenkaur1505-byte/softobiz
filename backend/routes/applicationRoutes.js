const express = require("express");
const router = express.Router();

const {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public route: Anyone can apply for a job
router.post("/", createApplication);

// Admin-only routes
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  getApplications
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  getApplicationById
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateApplication
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteApplication
);

module.exports = router;