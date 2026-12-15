const express = require("express");
const router = express.Router();

const {
  getIndustries,
  getIndustryById,
  createIndustry,
  updateIndustry,
  deleteIndustry
} = require("../controllers/industryController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getIndustries);
router.get("/:id", getIndustryById);

// Admin-only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createIndustry
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateIndustry
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteIndustry
);

module.exports = router;