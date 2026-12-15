const express = require("express");
const router = express.Router();

const {
  getFaqs,
  createFaq,
  updateFaq,
  deleteFaq
} = require("../controllers/faqController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public route
router.get("/", getFaqs);

// Admin-only routes
router.post("/", authMiddleware, roleMiddleware("admin"), createFaq);
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateFaq);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteFaq);

module.exports = router;
