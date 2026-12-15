const express = require("express");
const router = express.Router();

const {
  getCaseStudies,
  getCaseStudyById,
  createCaseStudy,
  updateCaseStudy,
  deleteCaseStudy
} = require("../controllers/caseStudyController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getCaseStudies);
router.get("/:id", getCaseStudyById);

// Admin-only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createCaseStudy
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateCaseStudy
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteCaseStudy
);

module.exports = router;