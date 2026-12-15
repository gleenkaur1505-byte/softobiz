const express = require("express");
const router = express.Router();

const {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} = require("../controllers/testimonialController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getTestimonials);
router.get("/:id", getTestimonialById);

// Admin-only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createTestimonial
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateTestimonial
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteTestimonial
);

module.exports = router;