const express = require("express");
const router = express.Router();

const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getJobs);
router.get("/:id", getJobById);

// Admin-only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createJob
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateJob
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteJob
);

module.exports = router;