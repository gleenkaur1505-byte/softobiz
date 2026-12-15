const express = require("express");
const router = express.Router();

const {
  getEnquiries,
  getEnquiryById,
  createEnquiry,
  updateEnquiry,
  deleteEnquiry
} = require("../controllers/enquiryController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public route: Anyone can submit an enquiry
router.post("/", createEnquiry);

// Admin-only routes
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  getEnquiries
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  getEnquiryById
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateEnquiry
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteEnquiry
);

module.exports = router;