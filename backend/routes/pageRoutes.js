const express = require("express");
const router = express.Router();

const {
  getPages,
  getPageById,
  createPage,
  updatePage,
  deletePage
} = require("../controllers/pageController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getPages);
router.get("/:id", getPageById);

// Admin-only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createPage
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updatePage
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deletePage
);

module.exports = router;